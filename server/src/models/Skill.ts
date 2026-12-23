import { Schema, model, Document } from "mongoose";
import { Skill as SkillType } from "shared";

export interface ISkill extends SkillType, Document {}

const skillSchema = new Schema<ISkill>(
  {},
  { timestamps: true }
);

const Skill = model<ISkill>("Skill", skillSchema);

export default Skill;