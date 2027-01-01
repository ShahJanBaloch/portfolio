import Project from "../models/Project";
import Skill from "../models/Skill";
import Certificate from "../models/Certificate";

export const projects = [
  {
    title: "GuardianX — Smart Security System",
    slug: "guardianx",
    shortDescription:
      "AI-powered smart security and access control with real-time threat detection and physical authentication.",
    description:
      "GuardianX is an AI-powered smart security and access control system combining real-time threat detection, facial recognition, RFID, fingerprint authentication, Arduino integration and intelligent monitoring. It blends computer vision and embedded hardware to reduce reliance on constant human monitoring.",
    category: "ai-iot",
    technologies: ["Python", "FastAPI", "OpenCV", "Arduino", "MySQL", "Machine Learning"],
    githubUrl: "https://github.com/ShahJanBaloch/GuardianX",
    problem:
      "Traditional security systems lack intelligent threat detection, require constant human monitoring and often produce high false-positive rates.",
    solution:
      "An AI-powered security system that combines computer vision, machine learning and Arduino sensors for real-time threat detection and multi-factor access control.",
    features: [
      "Real-time motion detection with OpenCV",
      "Custom ML model training pipeline",
      "Arduino hardware integration for sensor network",
      "FastAPI REST API for system control",
      "Alert notification system",
      "Comprehensive installation and configuration documentation",
    ],
    featured: true,
    published: true,
  },
  {
    title: "Baloch-RAAHNUMA",
    slug: "baloch-raahnuma",
    shortDescription:
      "AI-powered platform connecting Baloch students and youth with scholarships, jobs, internships and opportunities.",
    description:
      "Baloch-RAAHNUMA is an AI-powered platform connecting Baloch students and youth with scholarships, jobs, internships and opportunities through intelligent matching and personalized guidance. It aims to make verified opportunity information discoverable and actionable.",
    category: "web",
    technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "AI", "Authentication"],
    githubUrl: "https://github.com/ShahJanBaloch/Baloch-RAAHNUMA",
    liveUrl: "https://baloch-raahnuma.vercel.app",
    problem:
      "Youth in Balochistan lack centralized, verified information about scholarships, government jobs and internships, leading to missed advancement opportunities.",
    solution:
      "An opportunity discovery platform that aggregates and verifies opportunities and uses intelligent matching and personalized guidance.",
    features: [
      "Verified scholarship listings",
      "Government job announcements",
      "Internship and training opportunities",
      "Eligibility criteria checking",
      "User authentication system",
      "Admin dashboard for opportunity management",
    ],
    featured: true,
    published: true,
  },
  {
    title: "DTAN — Digital Traditional Artisan Network",
    slug: "dtan",
    shortDescription:
      "E-commerce platform connecting Balochi artisans with global markets.",
    description:
      "DTAN is a dedicated digital marketplace platform designed to preserve, showcase and commercialize traditional Balochi craftsmanship, connecting rural artisans with national and international markets.",
    category: "web",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/ShahJanBaloch/DTAN-Final-Project",
    liveUrl: "https://dtan-final-project44.vercel.app",
    problem:
      "Traditional Balochi craftsmanship lacks digital presence and market access, leaving rural artisans disconnected from broader commercial opportunities.",
    solution:
      "A dedicated digital marketplace platform that preserves, showcases and commercializes traditional Balochi craftsmanship.",
    features: [
      "Artisan product listings with categories",
      "E-commerce checkout workflow",
      "Product search and filtering",
      "Responsive design for all devices",
      "Production deployment on Vercel",
    ],
    featured: true,
    published: true,
  },
  {
    title: "Baloch Vehicle Service",
    slug: "baloch-vehicle-service",
    shortDescription:
      "Flutter mobile app for vehicle service management, appointments and maintenance records.",
    description:
      "A comprehensive vehicle service management mobile application built with Flutter and Supabase, providing service tracking, appointment scheduling, vehicle details and maintenance records. The repository includes authentication, realtime data, environment configuration, SQL migrations and RLS policy framework.",
    category: "mobile",
    technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Material Design 3"],
    githubUrl: "https://github.com/ShahJanBaloch/baloch-vehicle-service",
    problem:
      "Vehicle service management lacks a unified mobile platform for tracking service history, scheduling maintenance and managing customer appointments.",
    solution:
      "A cross-platform Flutter app with Supabase authentication and realtime data for vehicle service tracking and appointment scheduling.",
    features: [
      "Flutter cross-platform mobile UI (iOS + Android)",
      "Supabase authentication and realtime database",
      "Environment configuration system",
      "SQL migration scripts for database schema",
      "RLS (Row Level Security) policy framework",
      "Build scripts for APK and App Bundle generation",
    ],
    featured: false,
    published: true,
  },
  {
    title: "NSCT Prompt Writing 2027",
    slug: "nsct-prompt-writing",
    shortDescription:
      "Interactive educational platform for prompt engineering, prompt writing and context engineering.",
    description:
      "A complete, modern, responsive educational platform teaching prompt engineering, prompt writing, context engineering and AI communication from beginner to advanced level. Features include an interactive prompt builder, quizzes, flashcards and NSCT 2027 exam preparation built around a six-block blueprint framework.",
    category: "web",
    technologies: ["JavaScript", "HTML", "CSS", "Responsive Design"],
    githubUrl: "https://github.com/ShahJanBaloch/nsct-promptWriting2027",
    problem:
      "Learners preparing for prompt-focused assessments need structured, interactive practice rather than static documentation.",
    solution:
      "An interactive learning platform with a prompt builder, quizzes and flashcards that walks learners from fundamentals to advanced context engineering.",
    features: [
      "Interactive prompt builder",
      "Quizzes and flashcards",
      "Six-block blueprint framework",
      "NSCT 2027 exam preparation",
      "Beginner-to-advanced learning paths",
    ],
    featured: false,
    published: true,
  },
  {
    title: "UoT Academic Portal",
    slug: "uot-academic-portal",
    shortDescription:
      "Responsive university web portal for academic programs, faculty and announcements.",
    description:
      "A modern and responsive university website designed to provide students and visitors with easy access to academic programs, faculty information, announcements and essential resources.",
    category: "web",
    technologies: ["HTML5", "CSS", "JavaScript", "Tailwind CSS", "Responsive Design"],
    githubUrl: "https://github.com/ShahJanBaloch/uotproject",
    problem:
      "The university lacked a modern, responsive web presence giving students and visitors streamlined access to academic information.",
    solution:
      "A comprehensive university portal with academic programs, faculty directory, news and announcements, department pages and contact information.",
    features: [
      "University homepage with hero section",
      "Academic programs catalog",
      "Faculty directory with profiles",
      "News and announcements board",
      "Department information pages",
      "Contact form and location details",
      "Fully responsive mobile-first design",
    ],
    featured: false,
    published: true,
  },
  {
    title: "Portfolio Website",
    slug: "portfolio",
    shortDescription:
      "Full-stack portfolio built with React, TypeScript, Node.js, Express and MongoDB.",
    description:
      "A full-stack portfolio application with a separate client/server/shared architecture, featuring an authenticated admin dashboard, dynamic project and skill management, contact messages and responsive public pages.",
    category: "web",
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/ShahJanBaloch/portfolio",
    problem:
      "Needed a professional portfolio platform to showcase projects, skills and professional experience with dynamic admin management.",
    solution:
      "A full-stack portfolio application with separate client/server/shared architecture, admin authentication, content CRUD and responsive design.",
    features: [
      "React 18 + TypeScript frontend",
      "Node.js + Express REST API",
      "MongoDB + Mongoose database",
      "JWT authentication system",
      "Admin dashboard for content management",
      "Framer Motion animations",
      "Responsive public pages",
    ],
    featured: true,
    published: true,
  },
];

export const skills = [
  { name: "HTML", category: "frontend", published: true },
  { name: "CSS", category: "frontend", published: true },
  { name: "JavaScript", category: "frontend", published: true },
  { name: "TypeScript", category: "frontend", published: true },
  { name: "React", category: "frontend", published: true },
  { name: "Vue.js", category: "frontend", published: true },
  { name: "Tailwind CSS", category: "frontend", published: true },
  { name: "Material Design", category: "frontend", published: true },

  { name: "Node.js", category: "backend", published: true },
  { name: "Express", category: "backend", published: true },
  { name: "Python", category: "backend", published: true },
  { name: "FastAPI", category: "backend", published: true },
  { name: "Django", category: "backend", published: true },
  { name: "C#", category: "backend", published: true },

  { name: "Flutter", category: "mobile", published: true },
  { name: "Dart", category: "mobile", published: true },

  { name: "MongoDB", category: "data", published: true },
  { name: "PostgreSQL", category: "data", published: true },
  { name: "MySQL", category: "data", published: true },
  { name: "Supabase", category: "data", published: true },

  { name: "OpenCV", category: "ai", published: true },
  { name: "Machine Learning", category: "ai", published: true },
  { name: "Computer Vision", category: "ai", published: true },
  { name: "Prompt Engineering", category: "ai", published: true },

  { name: "Git", category: "tools", published: true },
  { name: "Vercel", category: "tools", published: true },
  { name: "Arduino", category: "tools", published: true },
  { name: "Unity", category: "tools", published: true },
];

export const seedPortfolio = async () => {
  await Project.deleteMany({});
  await Project.insertMany(projects);
  await Skill.deleteMany({});
  await Skill.insertMany(skills);
  await Certificate.deleteMany({});
  return { projects: projects.length, skills: skills.length };
};