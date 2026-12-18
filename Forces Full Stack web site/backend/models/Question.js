import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
      enum: [
        "Verbal Intelligence",
        "Non-Verbal Intelligence",
        "Physics",
        "Biology",
        "Mathematics",
        "General Knowledge",
        "English",
      ],
    },
    number: {
      type: Number,
      required: true,
      min: 1,
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (options) =>
          options.length === 4 && options.every((option) => option.trim()),
        message: "Every question must have four non-empty options.",
      },
    },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
      validate: Number.isInteger,
    },
    explanation: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["APPROVED", "PENDING"],
      default: "APPROVED",
    },
  },
  { timestamps: true }
);

questionSchema.index({ subject: 1, number: 1 }, { unique: true });

export default mongoose.model("Question", questionSchema);
