import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../Models/users.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// ===== Signup =====
router.post("/signup", async (req, res) => {
     console.log("Request body:", req.body);
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ ok: false, msg: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id, email: newUser.email }, process.env.SECRET_KEY, { expiresIn: "3h" });

    res.status(201).json({ ok: true, jwtToken: token, user: { id: newUser._id, email: newUser.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, msg: "Server error" });
  }
});

// ===== Login =====
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ ok: false, msg: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ ok: false, msg: "Invalid email or password" });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.SECRET_KEY, { expiresIn: "3h" });

    res.json({ ok: true, jwtToken: token, user: { id: user._id, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, msg: "Server error" });
  }
});

// ===== Requests (protected example) =====
router.get("/requests", authMiddleware, async (req, res) => {
  const exampleRequests = [
    { id: 1, name: "Request A", status: "Pending" },
    { id: 2, name: "Request B", status: "Approved" },
  ];
  res.json({ ok: true, requests: exampleRequests, user: req.user });
});

// ===== Profile (protected) =====
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json({ ok: true, user, requests: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, msg: "Server error" });
  }
});

export default router;
