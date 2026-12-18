import mongoose from "mongoose";

const vacancySchema = new mongoose.Schema(
  {
    force: {
      type: String,
      enum: ["ARMY", "NAVY", "AIRFORCE"],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    eligibility: {
      type: String,
      default: "Check Official Notification",
    },
    lastDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ["PENDING_APPROVAL", "ACTIVE", "UPCOMING", "CLOSED", "REJECTED"],
      default: "PENDING_APPROVAL",
    },
    sourceUrl: {
      type: String,
      required: true,
      trim: true,
    },
    sourceType: {
      type: String,
      enum: ["AUTO_SYNC", "MANUAL_ADMIN"],
      default: "AUTO_SYNC",
    },
  },
  { timestamps: true }
);

// Ek hi force + title duplicate na bane
vacancySchema.index({ force: 1, title: 1 }, { unique: true });

export default mongoose.model("Vacancy", vacancySchema);