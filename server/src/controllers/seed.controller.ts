import { Request, Response } from "express";
import Project from "../models/Project";
import Skill from "../models/Skill";
import Certificate from "../models/Certificate";
import User from "../models/User";
import bcrypt from "bcryptjs";

export const seedDatabase = async (_req: Request, res: Response) => {
  try {
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Certificate.deleteMany({});
    await User.deleteMany({});

    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await User.create({
      username: adminUsername,
      password: hashedPassword,
    });

    const projects = await Project.insertMany([
      {
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.",
        category: "fullstack",
        imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800&h=600",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        published: true,
      },
      {
        title: "Portfolio Website",
        description: "A modern portfolio website built with React, TypeScript, and Tailwind CSS. Features responsive design, smooth animations, and dark mode.",
        category: "frontend",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        published: true,
      },
      {
        title: "Task Management API",
        description: "A RESTful API for task management built with Node.js, Express, and MongoDB. Features include JWT authentication, CRUD operations, and pagination.",
        category: "backend",
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=600",
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        published: true,
      },
    ]);

    const skills = await Skill.insertMany([
      { name: "React", category: "frontend", level: 95 },
      { name: "TypeScript", category: "frontend", level: 90 },
      { name: "JavaScript", category: "frontend", level: 95 },
      { name: "Node.js", category: "backend", level: 88 },
      { name: "Express", category: "backend", level: 85 },
      { name: "MongoDB", category: "backend", level: 82 },
      { name: "Tailwind CSS", category: "frontend", level: 92 },
      { name: "Python", category: "backend", level: 78 },
    ]);

    const certificates = await Certificate.insertMany([
      {
        title: "AWS Certified Solutions Architect",
        issuer: "Amazon Web Services",
        date: "2024-01-15",
        imageUrl: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&q=80&w=800&h=600",
        credentialUrl: "https://aws.amazon.com",
      },
      {
        title: "Google Cloud Professional Developer",
        issuer: "Google Cloud",
        date: "2023-08-20",
        imageUrl: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&q=80&w=800&h=600",
        credentialUrl: "https://cloud.google.com",
      },
      {
        title: "Meta Frontend Developer",
        issuer: "Meta",
        date: "2023-05-10",
        imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800&h=600",
        credentialUrl: "https://www.coursera.org",
      },
    ]);

    res.json({
      success: true,
      message: "Database seeded successfully",
      data: {
        admin: admin.username,
        projects: projects.length,
        skills: skills.length,
        certificates: certificates.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error seeding database",
      data: null,
    });
  }
};