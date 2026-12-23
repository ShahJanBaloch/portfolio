import { Schema, model, Document } from "mongoose";
import { Skill as SkillType } from "shared";

export interface ISkill extends SkillType, Document {}

const skillSchema = new Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["frontend", "backend", "mobile", "data", "ai", "tools"],
      required: true,
    },
  },
  { timestamps: true },
);

const Skill = model<ISkill>("Skill", skillSchema);

export default Skill;
