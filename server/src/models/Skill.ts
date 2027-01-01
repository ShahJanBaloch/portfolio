import { Schema, model, Document } from "mongoose";

export interface ISkill extends Document {
  name: string;
  category: "frontend" | "backend" | "mobile" | "data" | "ai" | "tools";
  description?: string;
  icon?: string;
  displayOrder?: number;
  published?: boolean;
}

const skillSchema = new Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["frontend", "backend", "mobile", "data", "ai", "tools"],
      required: true,
    },
    description: { type: String },
    icon: { type: String },
    displayOrder: { type: Number },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Skill = model<ISkill>("Skill", skillSchema);

export default Skill;