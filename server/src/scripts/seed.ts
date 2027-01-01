import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/database";
import Admin from "../models/Admin";
import bcrypt from "bcrypt";
import { seedPortfolio } from "../seeds/portfolio";

const seedDB = async () => {
  await connectDB();
  const counts = await seedPortfolio();

  await Admin.deleteMany({});
  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  const admin = await Admin.create({
    username: adminUsername,
    password: hashedPassword,
  });

  console.log("Projects seeded:", counts.projects);
  console.log("Skills seeded:", counts.skills);
  console.log("Admin created:", admin.username);
  console.log("All data seeded successfully");
  process.exit();
};

seedDB();