import rateLimit from "express-rate-limit"
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // max 15 requests per IP
  message: { message: "Bohat zyada requests bheji gayi hain, 15 minute baad koshish karein." },
});
