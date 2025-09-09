import { verifyJWT } from "../Utils/jwt.js";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader)
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1]; // Bearer <token>
    if (!token)
      return res.status(401).json({ message: "Invalid token format" });

    const userInfo = verifyJWT(token);
    if (!userInfo)
      return res.status(401).json({ message: "Token expired or invalid" });

    req.user = userInfo; // attach decoded user info to request
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
