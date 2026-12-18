import jwt from "jsonwebtoken"

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: Token missing." });
  }

const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Access token expired or invalid." });
  }
};

// Role-based guard (e.g., authorizeRoles("ADMIN"))
 export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Access denied: Insufficient permissions." });
  }
  next();
};

// Force-based guard (e.g., authorizeForce("NAVY"))
 export const authorizeForce = (...forces) => (req, res, next) => {
  if (!forces.includes(req.user.force)) {
    return res.status(403).json({ message: "Ye content sirf specific force cadets ke liye hai." });
  }
  next();
};
