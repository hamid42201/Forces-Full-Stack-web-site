import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {User} from "../models/User.js";
import { FORCES_CONFIG } from "../config/forces.js";
import { registerSchema, loginSchema } from "../utils/validation.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  cookieOptions,
} from "../utils/tokens.js";
import { protect } from "../middleware/authMiddleware.js";
import { authLimiter } from "../middleware/rateLimiter.js";

const authRoutes = express.Router();

// 1. REGISTER
authRoutes.post("/register", authLimiter, async (req, res) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message });
    }

    const { fullName, email, password, selectedForce, targetPost } = parsed.data;

    // Validate Force & Active Post
    const postObj = FORCES_CONFIG[selectedForce]?.find((p) => p.id === targetPost);
    if (!postObj || postObj.status !== "ACTIVE") {
      return res.status(400).json({ message: "Selected post valid ya active nahi hai." });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "Email pehle se registered hai." });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      selectedForce,
      targetPost,
    });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshTokens.push({
      tokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    await user.save();

    res.cookie("refreshToken", refreshToken, cookieOptions);
    return res.status(201).json({
      accessToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        selectedForce: user.selectedForce,
        targetPost: user.targetPost,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Registration failed." });
  }
});

// 2. LOGIN (With 5-attempt Lockout)
authRoutes.post("/login", authLimiter, async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Email aur password Enter karein." });
    }

    const { email, password } = parsed.data;
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (user.isLocked) {
      return res.status(423).json({ message: "Zyada ghalat koshishon ki wajah se account 15 min ke liye lock hai." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      user.loginAttempts += 1;
      if (user.loginAttempts >= 5) {
        user.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
        user.loginAttempts = 0;
      }
      await user.save();
      return res.status(401).json({ message: "Invalid credentials." });
    }

    // Reset attempts & issue tokens
    user.loginAttempts = 0;
    user.lockUntil = undefined;

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshTokens.push({
      tokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    await user.save();

    res.cookie("refreshToken", refreshToken, cookieOptions);
    return res.json({
      accessToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        selectedForce: user.selectedForce,
        targetPost: user.targetPost,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Login error." });
  }
});

// 3. REFRESH TOKEN ROTATION
authRoutes.post("/refresh", async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) return res.status(401).json({ message: "No refresh token." });

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decoded.sub);
    if (!user) return res.status(401).json({ message: "User not found." });

    const incomingHash = hashToken(token);
    const tokenIndex = user.refreshTokens.findIndex((t) => t.tokenHash === incomingHash);

    // Token Reuse Detection (agar token chori ho kar dobara use ho to saare sessions khatam)
    if (tokenIndex === -1) {
      user.refreshTokens = [];
      await user.save();
      res.clearCookie("refreshToken", cookieOptions);
      return res.status(403).json({ message: "Security alert: Session revoked." });
    }

    // Rotate: purana remove karein, naya add karein
    user.refreshTokens.splice(tokenIndex, 1);
    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    user.refreshTokens.push({
      tokenHash: hashToken(newRefreshToken),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    await user.save();

    res.cookie("refreshToken", newRefreshToken, cookieOptions);
    return res.json({ accessToken: newAccessToken });
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired refresh token." });
  }
});

// 4. LOGOUT
authRoutes.post("/logout", async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (token) {
    const decoded = jwt.decode(token);
    if (decoded?.sub) {
      await User.findByIdAndUpdate(decoded.sub, {
        $pull: { refreshTokens: { tokenHash: hashToken(token) } },
      });
    }
  }
  res.clearCookie("refreshToken", cookieOptions);
  return res.json({ message: "Logged out successfully." });
});

// 5. PROTECTED PROFILE ROUTE
authRoutes.get("/me", protect, async (req, res) => {
  const user = await User.findById(req.user.sub).select("-refreshTokens");
  return res.json({ user });
});

export default authRoutes;