import { Schema, model, Document } from "mongoose";

export interface IProject extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  category: "web" | "mobile" | "ai-iot";
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  featured?: boolean;
  published?: boolean;
}

const projectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["web", "mobile", "ai-iot"],
      required: true,
    },
    technologies: [{ type: String }],
    githubUrl: { type: String },
    liveUrl: { type: String },
    thumbnail: { type: String },
    problem: { type: String },
    solution: { type: String },
    features: [{ type: String }],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Project = model<IProject>("Project", projectSchema);

export default Project;