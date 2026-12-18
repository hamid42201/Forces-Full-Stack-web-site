import express from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { User } from "../models/User.js";
import Question from "../models/Question.js";
import Vacancy from "../models/Vacancy.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { runVacancySync } from "../jobs/vacancySync.js";
import {
  generateQuestionsWithGemini,
  getGeminiModelName,
  isGeminiConfigured,
} from "../services/geminiQuestions.js";
import {
  QUESTION_SUBJECTS,
  serializeQuestion,
} from "../services/questionBank.js";

const adminRoutes = express.Router();
adminRoutes.use(protect, authorizeRoles("ADMIN"));

const questionInputSchema = z.object({
  subject: z.enum(QUESTION_SUBJECTS),
  question: z.string().trim().min(1).max(2000),
  options: z.array(z.string().trim().min(1).max(500)).length(4),
  correctAnswer: z.number().int().min(0).max(3),
  explanation: z.string().trim().max(2000).optional().default(""),
});
const questionUpdateSchema = questionInputSchema.omit({ subject: true });

const approvedFilter = (subject) => ({
  subject,
  $or: [{ status: "APPROVED" }, { status: { $exists: false } }],
});

async function getQuestionBank(subject) {
  const questions = await Question.find(approvedFilter(subject)).sort({ number: 1 }).lean();
  return questions.map((question, index) => ({
    ...serializeQuestion(question),
    number: index + 1,
  }));
}

adminRoutes.get("/overview", async (req, res) => {
  try {
    const totalCadets = await User.countDocuments({ role: "CADET" });
    const forceStats = await User.aggregate([
      { $match: { role: "CADET" } },
      { $group: { _id: "$selectedForce", count: { $sum: 1 } } },
    ]);

    const counts = { ARMY: 0, NAVY: 0, AIRFORCE: 0 };
    forceStats.forEach((item) => {
      counts[item._id] = item.count;
    });

    return res.json({
      totalCadets,
      counts,
    });
  } catch (err) {
    return res.status(500).json({ message: "Stats fetch karne mein masla aaya." });
  }
});

adminRoutes.get("/cadets", async (req, res) => {
  try {
    const filter = { role: "CADET" };
    if (req.query.force && req.query.force !== "ALL") {
      filter.selectedForce = req.query.force.toUpperCase();
    }

    const cadets = await User.find(filter)
      .select("fullName email selectedForce targetPost isVerified createdAt")
      .sort({ createdAt: -1 });

    return res.json({ cadets });
  } catch (err) {
    return res.status(500).json({ message: "Cadets list fetch nahi ho saki." });
  }
});

adminRoutes.delete("/cadets/:id", async (req, res) => {
  try {
    const deleted = await User.findOneAndDelete({
      _id: req.params.id,
      role: "CADET",
    });

    if (!deleted) {
      return res.status(404).json({ message: "Cadet nahi mila." });
    }

    return res.json({ message: "Cadet account delete kar diya gaya." });
  } catch (err) {
    return res.status(500).json({ message: "Delete karte waqt error aaya." });
  }
});

// ==========================================
// 2. VACANCY APPROVAL, SYNC & CRUD ROUTES
// ==========================================

// Saari vacancies dekhein (optional ?status=PENDING_APPROVAL ya ?force=ARMY)
adminRoutes.get("/vacancies", async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== "ALL") {
      filter.status = req.query.status.toUpperCase();
    }
    if (req.query.force && req.query.force !== "ALL") {
      filter.force = req.query.force.toUpperCase();
    }

    const vacancies = await Vacancy.find(filter).sort({ createdAt: -1 });
    return res.json({ count: vacancies.length, vacancies });
  } catch (err) {
    return res.status(500).json({ message: "Vacancies fetch karne mein error aaya." });
  }
});

// Sirf pending approval wali vacancies dekhein
adminRoutes.get("/vacancies/pending", async (req, res) => {
  try {
    const pending = await Vacancy.find({ status: "PENDING_APPROVAL" }).sort({ createdAt: -1 });
    return res.json({ count: pending.length, vacancies: pending });
  } catch (err) {
    return res.status(500).json({ message: "Pending vacancies load nahi ho sakیں." });
  }
});

// Auto-sync chalane ka manual trigger
adminRoutes.post("/vacancies/sync", async (req, res) => {
  try {
    const result = await runVacancySync();
    return res.json({ message: "Vacancy sync complete ho gaya.", result });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Purani AUTO_SYNC entries delete karein (MANUAL_ADMIN safe rahegi)
adminRoutes.delete("/vacancies/auto-synced", async (req, res) => {
  try {
    const result = await Vacancy.deleteMany({ sourceType: "AUTO_SYNC" });
    return res.json({
      message: "Purani auto-synced vacancies delete ho gayi hain.",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Manual nayi vacancy add karein (directly ACTIVE ya PENDING_APPROVAL)
adminRoutes.post("/vacancies", async (req, res) => {
  try {
    const { force, title, eligibility, lastDate, status, sourceUrl } = req.body;

    if (!force || !title || !sourceUrl) {
      return res.status(400).json({
        message: "force, title, aur sourceUrl dena zaroori hai.",
      });
    }

    const vacancy = await Vacancy.create({
      force: force.toUpperCase(),
      title: title.trim(),
      eligibility: eligibility || "Check Official Notification",
      lastDate: lastDate ? new Date(lastDate) : null,
      status: status ? status.toUpperCase() : "ACTIVE",
      sourceUrl: sourceUrl.trim(),
      sourceType: "MANUAL_ADMIN",
    });

    return res.status(201).json({
      message: "Vacancy add ho gayi.",
      vacancy,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Is force aur title ke saath vacancy pehle se maujood hai." });
    }
    return res.status(500).json({ message: err.message });
  }
});

// 1-Click Approve: Pending vacancy ko ACTIVE karein (saath mein lastDate/eligibility bhi edit ho sakti hai)
adminRoutes.patch("/vacancies/:id/approve", async (req, res) => {
  try {
    const { title, eligibility, lastDate } = req.body || {};
    const updates = { status: "ACTIVE" };

    if (title) updates.title = title.trim();
    if (eligibility) updates.eligibility = eligibility.trim();
    if (lastDate !== undefined) updates.lastDate = lastDate ? new Date(lastDate) : null;

    const vacancy = await Vacancy.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!vacancy) {
      return res.status(404).json({ message: "Vacancy nahi mili." });
    }

    return res.json({ message: "Vacancy approve aur live ho gayi.", vacancy });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Reject karein
adminRoutes.patch("/vacancies/:id/reject", async (req, res) => {
  try {
    const vacancy = await Vacancy.findByIdAndUpdate(
      req.params.id,
      { status: "REJECTED" },
      { new: true }
    );

    if (!vacancy) {
      return res.status(404).json({ message: "Vacancy nahi mili." });
    }

    return res.json({ message: "Vacancy reject ho gayi.", vacancy });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Kisi bhi vacancy ka status ya fields update karein (e.g. ACTIVE -> CLOSED)
adminRoutes.patch("/vacancies/:id", async (req, res) => {
  try {
    const { force, title, eligibility, lastDate, status, sourceUrl } = req.body;
    const updates = {};

    if (force) updates.force = force.toUpperCase();
    if (title) updates.title = title.trim();
    if (eligibility) updates.eligibility = eligibility.trim();
    if (lastDate !== undefined) updates.lastDate = lastDate ? new Date(lastDate) : null;
    if (status) updates.status = status.toUpperCase();
    if (sourceUrl) updates.sourceUrl = sourceUrl.trim();

    const updated = await Vacancy.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Vacancy nahi mili." });
    }

    return res.json({ message: "Vacancy update ho gayi.", vacancy: updated });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Vacancy delete karein
adminRoutes.delete("/vacancies/:id", async (req, res) => {
  try {
    const deleted = await Vacancy.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Vacancy nahi mili." });
    }
    return res.json({ message: "Vacancy delete ho gayi." });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

adminRoutes.post("/questions", async (req, res) => {
  const parsed = questionInputSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }

  try {
    const lastQuestion = await Question.findOne({ subject: parsed.data.subject })
      .sort({ number: -1 })
      .select("number")
      .lean();
    const question = await Question.create({
      ...parsed.data,
      number: (lastQuestion?.number || 0) + 1,
    });
    const questions = await getQuestionBank(question.subject);
    return res.status(201).json({
      message: "Question save ho gaya.",
      question: serializeQuestion(question),
      questions,
    });
  } catch (error) {
    console.error("[Question Create Error]:", error.message);
    return res.status(500).json({ message: "Question save nahi ho saka." });
  }
});

adminRoutes.patch("/questions/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Question ID valid nahi hai." });
  }
  const parsed = questionUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }

  try {
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      parsed.data,
      { new: true, runValidators: true }
    );
    if (!question) {
      return res.status(404).json({ message: "Question nahi mila." });
    }

    return res.json({
      message: "Question update ho gaya.",
      question: serializeQuestion(question),
      questions: await getQuestionBank(question.subject),
    });
  } catch (error) {
    console.error("[Question Update Error]:", error.message);
    return res.status(500).json({ message: "Question update nahi ho saka." });
  }
});

adminRoutes.delete("/questions/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Question ID valid nahi hai." });
  }

  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(404).json({ message: "Question nahi mila." });
    }

    return res.json({
      message: "Question delete ho gaya.",
      questions: await getQuestionBank(question.subject),
    });
  } catch (error) {
    console.error("[Question Delete Error]:", error.message);
    return res.status(500).json({ message: "Question delete nahi ho saka." });
  }
});

const BANK_LIMIT_PER_SUBJECT = 200;

adminRoutes.get("/questions/ai-status", async (req, res) => {
  try {
    return res.json({
      keyConfigured: isGeminiConfigured(),
      model: await getGeminiModelName().catch(() => null),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

adminRoutes.post("/questions/generate", async (req, res) => {
  const subject = QUESTION_SUBJECTS.find(
    (item) => item.toLowerCase() === String(req.body?.subject || "").toLowerCase()
  );
  if (!subject) {
    return res.status(400).json({ message: "Question subject valid nahi hai." });
  }
  const count = Math.min(Math.max(Number(req.body?.count) || 20, 1), 50);

  try {
    const generated = await generateQuestionsWithGemini(subject, count);
    if (!generated.length) {
      return res.status(502).json({
        message: "Gemini ne koi valid sawal nahi bheja. Dobara try karein.",
      });
    }

    const existing = await Question.find({ subject }).select("question number").lean();
    const seen = new Set(
      existing.map((q) => q.question.trim().toLowerCase().replace(/\s+/g, " "))
    );
    let nextNumber = existing.reduce((max, q) => Math.max(max, q.number || 0), 0) + 1;

    const fresh = [];
    for (const item of generated) {
      const key = item.question.trim().toLowerCase().replace(/\s+/g, " ");
      if (seen.has(key)) continue;
      seen.add(key);
      fresh.push({ ...item, subject, number: nextNumber, status: "PENDING" });
      nextNumber += 1;
    }

    const saved = fresh.length ? await Question.insertMany(fresh) : [];
    return res.status(201).json({
      message: `${saved.length} naye sawal pending list mein aa gaye. Approve karein to bank mein shamil honge.`,
      saved: saved.length,
      skipped: generated.length - saved.length,
      pending: saved.map(serializeQuestion),
    });
  } catch (error) {
    console.error("[Gemini Generate Error]:", error.message);
    return res.status(500).json({ message: error.message });
  }
});

adminRoutes.get("/questions/pending", async (req, res) => {
  const subject = QUESTION_SUBJECTS.find(
    (item) => item.toLowerCase() === String(req.query.subject || "").toLowerCase()
  );
  try {
    const pending = await Question.find({
      status: "PENDING",
      ...(subject ? { subject } : {}),
    })
      .sort({ createdAt: 1 })
      .lean();
    return res.json({ pending: pending.map(serializeQuestion) });
  } catch (error) {
    console.error("[Pending Questions Error]:", error.message);
    return res.status(500).json({ message: "Pending sawal load nahi ho sake." });
  }
});

adminRoutes.patch("/questions/:id/approve", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Question ID valid nahi hai." });
  }
  try {
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      { status: "APPROVED" },
      { new: true }
    );
    if (!question) {
      return res.status(404).json({ message: "Question nahi mila." });
    }

    const approved = await Question.find(approvedFilter(question.subject))
      .sort({ createdAt: 1, number: 1 })
      .select("_id")
      .lean();
    let removed = 0;
    if (approved.length > BANK_LIMIT_PER_SUBJECT) {
      const excess = approved
        .slice(0, approved.length - BANK_LIMIT_PER_SUBJECT)
        .map((item) => item._id);
      const result = await Question.deleteMany({ _id: { $in: excess } });
      removed = result.deletedCount || 0;
    }

    return res.json({
      message:
        removed > 0
          ? `Sawal approve ho gaya. Bank 200 par rakhne ke liye ${removed} sab se purana sawal nikal diya gaya.`
          : "Sawal approve ho gaya aur bank mein shamil ho gaya.",
      removed,
      questions: await getQuestionBank(question.subject),
    });
  } catch (error) {
    console.error("[Question Approve Error]:", error.message);
    return res.status(500).json({ message: "Sawal approve nahi ho saka." });
  }
});

export default adminRoutes;
