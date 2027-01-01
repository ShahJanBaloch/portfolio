import { Request, Response } from "express";
import "dotenv/config";
import Admin from "../models/Admin";
import bcrypt from "bcrypt";
import { seedPortfolio } from "../seeds/portfolio";

export const seedDatabase = async (_req: Request, res: Response) => {
  try {
    const counts = await seedPortfolio();

    await Admin.deleteMany({});
    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const admin = await Admin.create({
      username: adminUsername,
      password: hashedPassword,
    });

    res.json({
      success: true,
      message: "Database seeded successfully",
      data: {
        admin: admin.username,
        projects: counts.projects,
        skills: counts.skills,
        certificates: 0,
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    res.status(500).json({
      success: false,
      message: "Error seeding database: " + (error as Error).message,
      data: null,
    });
  }
};