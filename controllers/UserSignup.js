

import bcrypt from "bcrypt";
import { User } from "../Models/users.js";
import { signJWT } from "../Utils/jwt.js";

export const UserSignup = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ ok: false, msg: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the new user
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    // Generate JWT
    const token = signJWT({ id: newUser._id, email: newUser.email });

    res.status(201).json({ ok: true, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, msg: "Server error" });
  }
};
