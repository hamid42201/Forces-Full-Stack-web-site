import express from "express";
import Question from "../models/Question.js";
import { User } from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";
import { QUESTION_SUBJECTS } from "../services/questionBank.js";

const questionRoutes = express.Router();

const QUESTIONS_PER_SET = 200;

const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const makeSetEntry = (question) => ({
  questionId: String(question._id),
  optionOrder: shuffle([0, 1, 2, 3]),
});

questionRoutes.get("/", async (_req, res) => {
  return res.json({ subjects: QUESTION_SUBJECTS });
});

questionRoutes.get("/:subject", protect, async (req, res) => {
  const subject = QUESTION_SUBJECTS.find(
    (item) => item.toLowerCase() === req.params.subject.toLowerCase()
  );
  if (!subject) {
    return res.status(404).json({ message: "Question subject nahi mila." });
  }

  try {
    const user = await User.findById(req.user.sub);
    if (!user) {
      return res.status(401).json({ message: "User nahi mila." });
    }

    const bank = await Question.find({
      subject,
      $or: [{ status: "APPROVED" }, { status: { $exists: false } }],
    }).lean();
    const byId = new Map(bank.map((q) => [String(q._id), q]));

    let set = Array.isArray(user.questionSets?.[subject])
      ? user.questionSets[subject].filter((entry) => byId.has(entry.questionId))
      : [];

    if (set.length < Math.min(QUESTIONS_PER_SET, bank.length)) {
      const alreadyInSet = new Set(set.map((entry) => entry.questionId));
      const fresh = shuffle(
        bank.filter((q) => !alreadyInSet.has(String(q._id)))
      )
        .slice(0, QUESTIONS_PER_SET - set.length)
        .map(makeSetEntry);
      set = shuffle([...set, ...fresh]);

      user.questionSets = { ...(user.questionSets || {}), [subject]: set };
      user.markModified("questionSets");
      await user.save();
    }

    return res.json({
      subject,
      questions: set.map((entry, index) => {
        const question = byId.get(entry.questionId);
        return {
          ...question,
          options: entry.optionOrder.map((i) => question.options[i]),
          correctAnswer: entry.optionOrder.indexOf(question.correctAnswer),
          number: index + 1,
          id: String(question._id),
        };
      }),
    });
  } catch (error) {
    console.error("[Question Bank Fetch Error]:", error.message);
    return res.status(500).json({ message: "Question bank load nahi ho saka." });
  }
});

export default questionRoutes;
