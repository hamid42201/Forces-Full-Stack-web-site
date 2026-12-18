import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from 'dotenv'
import { setServers } from "node:dns";
import {User} from "./models/User.js";
dotenv.config()
setServers(["8.8.8.8", "1.1.1.1"]);

const seedAdmin = async () => {
  try {
    if (!process.env.MONGO_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      throw new Error("MONGO_URI, ADMIN_EMAIL, and ADMIN_PASSWORD must be configured.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
    const plainPassword = process.env.ADMIN_PASSWORD;

    const exists = await User.findOne({ email });
    if (exists) {
      console.log("Admin pehle se maujood hai:", email);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(plainPassword, 12);
    await User.create({
      fullName: "System Admin",
      email,
      password: hashedPassword,
      selectedForce: "NAVY",
      targetPost: "navy-sailor",
      role: "ADMIN",
      isVerified: true,
    });

    console.log("Admin account ban gaya:", email);
    process.exit(0);
  } catch (err) {
    console.error("Seed Admin Error:", err.message);
    process.exit(1);
  }
};

seedAdmin();