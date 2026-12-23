import { Schema, model, Document } from "mongoose";
import { Project as ProjectType } from "../../shared/src/types";

export interface IProject extends ProjectType, Document {}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ["web", "mobile", "ai-iot"], required: true },
    technologies: [{ type: String, required: true }],
    githubUrl: { type: String },
    liveUrl: { type: String },
    thumbnail: { type: String },
    problem: { type: String },
    solution: { type: String },
    features: [{ type: String }],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Project = model<IProject>("Project", projectSchema);

export default Project;