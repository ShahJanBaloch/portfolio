import { Request, Response } from "express";
import 'dotenv/config';
import Project from "../models/Project";
import Skill from "../models/Skill";
import Certificate from "../models/Certificate";
import Admin from "../models/Admin";
import bcrypt from "bcrypt";

export const seedDatabase = async (_req: Request, res: Response) => {
  try {
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Certificate.deleteMany({});
    await Admin.deleteMany({});

    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await Admin.create({
      username: adminUsername,
      password: hashedPassword,
    });

    const projects = await Project.insertMany([
      {
        title: "E-Commerce Platform",
        slug: "e-commerce-platform",
        shortDescription: "Full-stack e-commerce solution with payment integration",
        description: "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.",
        category: "web",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800&h=600",
        problem: "Need for scalable online store",
        solution: "Built full-stack platform with modern tech",
        features: ["User auth", "Cart", "Payments"],
        featured: true,
        published: true,
      },
      {
        title: "Portfolio Website",
        slug: "portfolio-website",
        shortDescription: "Modern responsive portfolio with dark mode",
        description: "A modern portfolio website built with React, TypeScript, and Tailwind CSS. Features responsive design, smooth animations, and dark mode.",
        category: "web",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600",
        problem: "Need professional portfolio",
        solution: "Built responsive portfolio with animations",
        features: ["Responsive", "Dark mode", "Animations"],
        featured: true,
        published: true,
      },
      {
        title: "Task Management API",
        slug: "task-management-api",
        shortDescription: "RESTful API with JWT authentication",
        description: "A RESTful API for task management built with Node.js, Express, and MongoDB. Features include JWT authentication, CRUD operations, and pagination.",
        category: "web",
        technologies: ["Node.js", "Express", "MongoDB"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=600",
        problem: "Need backend API for tasks",
        solution: "Built RESTful API with authentication",
        features: ["JWT auth", "CRUD", "Pagination"],
        featured: false,
        published: true,
      },
    ]);

    const skills = await Skill.insertMany([
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "JavaScript", category: "frontend" },
      { name: "Node.js", category: "backend" },
      { name: "Express", category: "backend" },
      { name: "MongoDB", category: "backend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "Python", category: "backend" },
    ]);

    const certificates = await Certificate.insertMany([
      {
        title: "AWS Certified Solutions Architect",
        issuer: "Amazon Web Services",
        date: "2024-01-15",
        url: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&q=80&w=800&h=600",
      },
      {
        title: "Google Cloud Professional Developer",
        issuer: "Google Cloud",
        date: "2023-08-20",
        url: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&q=80&w=800&h=600",
      },
      {
        title: "Meta Frontend Developer",
        issuer: "Meta",
        date: "2023-05-10",
        url: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800&h=600",
      },
    ]);

    res.json({
      success: true,
      message: "Database seeded successfully",
      data: {
        admin: admin.get("username"),
        projects: projects.length,
        skills: skills.length,
        certificates: certificates.length,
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