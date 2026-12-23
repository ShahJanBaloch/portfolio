import { Schema, model, Document } from "mongoose";
import { Project as ProjectType } from "shared";

export interface IProject extends ProjectType, Document {}

const projectSchema = new Schema<IProject>(
  {},
  { timestamps: true }
);

const Project = model<IProject>("Project", projectSchema);

export default Project;