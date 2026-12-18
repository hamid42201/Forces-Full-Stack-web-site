import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { setServers } from "node:dns";
import vacancyRoutes from "./routes/vacancyRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import Question from "./models/Question.js";
import QuestionBankMetadata from "./models/QuestionBankMetadata.js";
import { seedQuestionBankIfNeeded } from "./services/questionBank.js";

const app = express();
setServers(["8.8.8.8", "1.1.1.1"]);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vacancies", vacancyRoutes);
app.use("/api/questions", questionRoutes);

app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  return res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "unavailable",
    database: connected ? "connected" : "disconnected",
  });
});

const requiredEnvironment = [
  "MONGO_URI",
  "CLIENT_URL",
  "ACCESS_TOKEN_SECRET",
  "REFRESH_TOKEN_SECRET",
];
const missingEnvironment = requiredEnvironment.filter(
  (key) => !process.env[key]
);

if (missingEnvironment.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingEnvironment.join(", ")}`
  );
}

await connectDB();
await seedQuestionBankIfNeeded(Question, QuestionBankMetadata);

export default app;
