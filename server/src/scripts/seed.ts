import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/database";
import Project from "../models/Project";
import Skill from "../models/Skill";
import Admin from "../models/Admin";
import bcrypt from "bcrypt";

const projects = [
  {
    title: "DTAN - Digital Traditional Artisan Network",
    slug: "dtan",
    shortDescription: "E-commerce platform connecting Balochi artisans with global markets.",
    description: "DTAN is a dedicated digital marketplace platform designed to preserve, showcase, and commercialize traditional Balochi craftsmanship, connecting rural artisans with national and international markets.",
    category: "web",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB", "Vercel"],
    githubUrl: "https://github.com/ShahJanBaloch/DTAN-Final-Project",
    liveUrl: "https://dtan-final-project44.vercel.app",
    problem: "Traditional Balochi craftsmanship lacks digital presence and market access, leaving rural artisans disconnected from broader commercial opportunities.",
    solution: "A dedicated digital marketplace platform designed to preserve, showcase, and commercialize traditional Balochi craftsmanship, connecting rural artisans with national and international markets.",
    features: [
      "Artisan product listings with categories",
      "E-commerce checkout workflow",
      "Product search and filtering",
      "Responsive design for all devices",
      "Production deployment on Vercel"
    ],
    featured: true,
    published: true,
  },
  {
    title: "Baloch Vehicle Service",
    slug: "baloch-vehicle-service",
    shortDescription: "Flutter mobile app for vehicle service management.",
    description: "A comprehensive vehicle service management mobile application built with Flutter and Supabase, providing real-time service tracking and appointment scheduling.",
    category: "mobile",
    technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Material Design 3"],
    githubUrl: "https://github.com/ShahJanBaloch/baloch-vehicle-service",
    problem: "Vehicle service management lacks a unified mobile platform for tracking service history, scheduling maintenance, and managing customer appointments.",
    solution: "A comprehensive vehicle service management mobile application built with Flutter and Supabase, providing real-time service tracking and appointment scheduling.",
    features: [
      "Flutter cross-platform mobile UI (iOS + Android)",
      "Supabase authentication and realtime database",
      "Environment configuration system",
      "SQL migration scripts for database schema",
      "RLS (Row Level Security) policy framework",
      "Build scripts for APK and App Bundle generation"
    ],
    featured: true,
    published: true,
  },
  {
    title: "GuardianX - Smart Security System",
    slug: "guardianx",
    shortDescription: "AI-powered smart security system with computer vision and IoT.",
    description: "GuardianX is an AI-powered smart security system combining computer vision, machine learning, and IoT hardware to provide real-time threat detection with minimal human intervention.",
    category: "ai-iot",
    technologies: ["Python", "FastAPI", "OpenCV", "MySQL", "Arduino", "Machine Learning"],
    githubUrl: "https://github.com/ShahJanBaloch/GuardianX",
    problem: "Traditional security systems lack intelligent threat detection, requiring constant human monitoring and producing high false positive rates.",
    solution: "An AI-powered smart security system combining computer vision, machine learning, and IoT hardware to provide real-time threat detection with minimal human intervention.",
    features: [
      "Real-time motion detection with OpenCV",
      "Custom ML model training pipeline",
      "Arduino hardware integration for sensor network",
      "FastAPI REST API for system control",
      "Alert notification system",
      "Comprehensive installation and configuration documentation"
    ],
    featured: true,
    published: true,
  },
  {
    title: "UoT Academic Portal",
    slug: "uot-academic-portal",
    shortDescription: "Modern responsive university web portal for University of Turbat.",
    description: "A comprehensive university web portal providing centralized access to academic programs, faculty directory, news announcements, and contact information.",
    category: "web",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript", "Responsive Design"],
    githubUrl: "https://github.com/ShahJanBaloch/uotproject",
    problem: "University of Turbat lacked a modern, responsive web presence giving students and visitors streamlined access to academic information.",
    solution: "A comprehensive university web portal providing centralized access to academic programs, faculty directories, news announcements, and contact information.",
    features: [
      "University homepage with hero section",
      "Academic programs catalog",
      "Faculty directory with profiles",
      "News and announcements board",
      "Department information pages",
      "Contact form and location details",
      "Fully responsive mobile-first design"
    ],
    featured: true,
    published: true,
  },
  {
    title: "Baloch-RAAHNUMA",
    slug: "baloch-raahnuma",
    shortDescription: "Opportunity discovery platform for Balochistan youth.",
    description: "Baloch-RAAHNUMA is an opportunity discovery platform that aggregates and verifies educational and career opportunities for Balochistan youth, providing eligibility checking and application guidance.",
    category: "web",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Authentication"],
    githubUrl: "https://github.com/ShahJanBaloch/Baloch-RAAHNUMA",
    problem: "Youth in Balochistan lack centralized, verified information about scholarships, government jobs, and internship opportunities, leading to missed educational and career advancement prospects.",
    solution: "An opportunity discovery platform that aggregates and verifies educational and career opportunities for Balochistan youth, providing eligibility checking and application guidance.",
    features: [
      "Verified scholarship listings",
      "Government job announcements",
      "Internship and training opportunities",
      "Eligibility criteria checking",
      "User authentication system",
      "Admin dashboard for opportunity management"
    ],
    featured: true,
    published: true,
  },
  {
    title: "Portfolio Website",
    slug: "portfolio",
    shortDescription: "Full-stack portfolio built with React, TypeScript, and MongoDB.",
    description: "A comprehensive full-stack portfolio website built with React 18, TypeScript, Node.js, Express, and MongoDB, featuring project showcase, admin dashboard, and contact management.",
    category: "web",
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/ShahJanBaloch/portfolio",
    problem: "Needed a professional portfolio platform to showcase projects, skills, and professional experience with dynamic admin management.",
    solution: "A full-stack portfolio application with separate client/server/shared architecture, featuring admin authentication, project CRUD operations, and responsive design.",
    features: [
      "React 18 + TypeScript frontend",
      "Node.js + Express REST API",
      "MongoDB + Mongoose database",
      "JWT authentication system",
      "Admin dashboard for content management",
      "Framer Motion animations",
      "Cloudinary image integration"
    ],
    featured: true,
    published: true,
  },
  {
    title: "ShahJanBaloch Profile README",
    slug: "shahjanbaloch-profile",
    shortDescription: "Dynamic GitHub profile README with project showcase.",
    description: "A comprehensive GitHub profile README that serves as a professional landing page, showcasing engineering focus areas, featured projects, and technical stack.",
    category: "web",
    technologies: ["Markdown", "SVG", "GitHub", "README"],
    githubUrl: "https://github.com/ShahJanBaloch/ShahJanBaloch",
    problem: "GitHub profile lacked a dynamic, professional presentation of engineering capabilities and project portfolio.",
    solution: "A comprehensive profile README that acts as a landing page, highlighting technical expertise, featured builds, and contact information.",
    features: [
      "Featured projects showcase section",
      "Technical stack categorization",
      "Engineering focus areas display",
      "Contact links and social profiles",
      "SVG icon assets and branding"
    ],
    featured: true,
    published: true,
  },
  {
    title: "Applied AI & RAG Systems",
    slug: "ai-rag-systems",
    shortDescription: "Document-grounded LLM workflows with vector search.",
    description: "Building document-grounded assistants and automated API workflows powered by vector embeddings, semantic search, and structured tool calling.",
    category: "ai-iot",
    technologies: ["Python", "FastAPI", "LLMs", "Vector Search", "Embeddings", "Semantic Search"],
    githubUrl: "https://github.com/ShahJanBaloch",
    problem: "Traditional chatbot implementations lack grounding in specific documents and produce hallucinations.",
    solution: "Retrieval-Augmented Generation (RAG) systems that combine document embeddings with LLM reasoning for accurate, context-aware responses.",
    features: [
      "Document embedding and vector storage",
      "Semantic search retrieval pipeline",
      "LLM integration with context injection",
      "FastAPI REST endpoints",
      "Structured tool calling framework"
    ],
    featured: true,
    published: true,
  },
];

const skills = [
  { name: "HTML", category: "frontend", published: true },
  { name: "CSS", category: "frontend", published: true },
  { name: "JavaScript", category: "frontend", published: true },
  { name: "TypeScript", category: "frontend", published: true },
  { name: "React", category: "frontend", published: true },
  { name: "Next.js", category: "frontend", published: true },
  { name: "Tailwind CSS", category: "frontend", published: true },
  { name: "Material Design", category: "frontend", published: true },

  { name: "Node.js", category: "backend", published: true },
  { name: "Express", category: "backend", published: true },
  { name: "Python", category: "backend", published: true },
  { name: "FastAPI", category: "backend", published: true },
  { name: "Django", category: "backend", published: true },
  { name: "ASP.NET Core", category: "backend", published: true },

  { name: "Flutter", category: "mobile", published: true },
  { name: "Dart", category: "mobile", published: true },

  { name: "MongoDB", category: "data", published: true },
  { name: "PostgreSQL", category: "data", published: true },
  { name: "MySQL", category: "data", published: true },
  { name: "Supabase", category: "data", published: true },
  { name: "Firebase", category: "data", published: true },

  { name: "OpenCV", category: "ai", published: true },
  { name: "Machine Learning", category: "ai", published: true },
  { name: "LLMs", category: "ai", published: true },
  { name: "RAG", category: "ai", published: true },
  { name: "Semantic Search", category: "ai", published: true },

  { name: "Git", category: "tools", published: true },
  { name: "Docker", category: "tools", published: true },
  { name: "VS Code", category: "tools", published: true },
  { name: "Arduino", category: "tools", published: true },
  { name: "Vercel", category: "tools", published: true },
];

const seedDB = async () => {
  await connectDB();

  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log("Projects seeded successfully");

  await Skill.deleteMany({});
  await Skill.insertMany(skills);
  console.log("Skills seeded successfully");

  const adminExists = await Admin.findOne({ username: "admin" });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await Admin.create({ username: "admin", password: hashedPassword });
    console.log("Admin created successfully");
  } else {
    console.log("Admin already exists");
  }

  console.log("All data seeded successfully");
  process.exit();
};

seedDB();