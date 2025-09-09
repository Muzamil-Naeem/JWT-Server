import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose, { connect } from 'mongoose';
import UserRoute from "./Routes/user.js";
import { ConnectMongoDb } from './Utils/mongodb.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("DB Connection Error:", err));
ConnectMongoDb();

// Routes
app.use("/user", UserRoute);

// Start server
app.listen(5050, () => console.log("Server running on port 5050"));
