import { Schema, model, Document } from "mongoose";
import { Skill as SkillType } from "@/shared/types";

export interface ISkill extends SkillType, Document {}

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["frontend", "backend", "mobile", "data", "ai", "tools"],
      required: true,
    },
    description: { type: String },
    icon: { type: String },
    displayOrder: { type: Number, default: 0 },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Skill = model<ISkill>("Skill", skillSchema);

export default Skill;