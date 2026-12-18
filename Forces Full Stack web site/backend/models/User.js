import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    selectedForce: { type: String, enum: ["ARMY", "NAVY", "AIRFORCE"], required: true },
    targetPost: { type: String, required: true },
    role: { type: String, enum: ["CADET", "ADMIN"], default: "CADET" },
    isVerified: { type: Boolean, default: false },
    refreshTokens: [{ tokenHash: String, expiresAt: Date }],
    loginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    questionSets: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

userSchema.virtual("isLocked").get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

export const User=new mongoose.model("User", userSchema);
