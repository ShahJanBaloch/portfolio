import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/database";
import Project from "../models/Project";
import Skill from "../models/Skill";

const projects = [
  {
    title: "Baloch-RAAHNUMA",
    slug: "baloch-raahnuma",
    shortDescription:
      "A career counseling platform for students in Balochistan.",
    description:
      "Baloch-RAAHNUMA is a web platform that provides career counseling and guidance to students in Balochistan, helping them make informed decisions about their future.",
    category: "web",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/ShahJanBaloch/Baloch-RAAHNUMA",
    liveUrl: "https://baloch-raahnuma.web.app/",
    featured: true,
    published: true,
  },
  {
    title: "GuardianX",
    slug: "guardianx",
    shortDescription:
      "A mobile app for ensuring the safety and security of individuals.",
    description:
      "GuardianX is a mobile application that provides personal safety features, including emergency alerts, location tracking, and a network of trusted contacts.",
    category: "mobile",
    technologies: ["Flutter", "Firebase"],
    githubUrl: "https://github.com/ShahJanBaloch/GuardianX",
    featured: true,
    published: true,
  },
  {
    title: "Baloch Vehicle Service",
    slug: "baloch-vehicle-service",
    shortDescription:
      "A web application for managing vehicle services and repairs.",
    description:
      "Baloch Vehicle Service is a web application that allows users to book vehicle services, track repairs, and manage their vehicle maintenance history.",
    category: "web",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/ShahJanBaloch/Baloch-Vehicle-Service",
    published: true,
  },
  {
    title: "DTAN",
    slug: "dtan",
    shortDescription:
      "A platform for the a network of IT professionals and students.",
    description:
      "DTAN (District Turbat Tech Alliance Network) is a platform that connects IT professionals and students in the Turbat district, fostering collaboration and knowledge sharing.",
    category: "web",
    technologies: ["React", "Firebase"],
    githubUrl: "https://github.com/ShahJanBaloch/DTAN",
    liveUrl: "https://dtan.org/",
    published: true,
  },
  {
    title: "UoT Academic Portal",
    slug: "uot-academic-portal",
    shortDescription: "An academic portal for the University of Turbat.",
    description:
      "The UoT Academic Portal is a web application that provides students and faculty with access to academic information, including courses, grades, and schedules.",
    category: "web",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/ShahJanBaloch/UoT-Academic-Portal",
    published: true,
  },
];

const skills = [
  // Frontend
  { name: "HTML", category: "frontend", published: true },
  { name: "CSS", category: "frontend", published: true },
  { name: "JavaScript", category: "frontend", published: true },
  { name: "TypeScript", category: "frontend", published: true },
  { name: "React", category: "frontend", published: true },
  { name: "Next.js", category: "frontend", published: true },
  { name: "Tailwind CSS", category: "frontend", published: true },

  // Backend
  { name: "Node.js", category: "backend", published: true },
  { name: "Express", category: "backend", published: true },
  { name: "Python", category: "backend", published: true },
  { name: "Flask", category: "backend", published: true },

  // Mobile
  { name: "Flutter", category: "mobile", published: true },
  { name: "Dart", category: "mobile", published: true },

  // Data
  { name: "MongoDB", category: "data", published: true },
  { name: "Firebase", category: "data", published: true },
  { name: "SQL", category: "data", published: true },

  // AI
  { name: "LangChain", category: "ai", published: true },
  { name: "OpenAI API", category: "ai", published: true },

  // Tools
  { name: "Git", category: "tools", published: true },
  { name: "Docker", category: "tools", published: true },
  { name: "VS Code", category: "tools", published: true },
];

const seedDB = async () => {
  await connectDB();

  await Project.deleteMany({});
  await Project.insertMany(projects);

  await Skill.deleteMany({});
  await Skill.insertMany(skills);

  console.log("Data seeded successfully");
  process.exit();
};

seedDB();
