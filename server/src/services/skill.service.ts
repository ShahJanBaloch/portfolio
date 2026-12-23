import Skill, { ISkill } from "../models/Skill";

interface GetSkillsQuery {
  page?: string | number;
  limit?: string | number;
  category?: string;
  search?: string;
  sort?: string;
  published?: string;
}

export const getSkills = async (query: GetSkillsQuery): Promise<ISkill[]> => {
  const { page = 1, limit = 10, category, search, sort, published } = query;

  const filter: Record<string, unknown> = {};
  if (category) filter.category = category;
  if (search) filter.name = { $regex: search, $options: "i" };
  if (published) filter.published = published === "true";

  const sortOptions: Record<string, 1 | -1> = {};
  if (sort) {
    const [key, order] = sort.split(":");
    sortOptions[key] = order === "desc" ? -1 : 1;
  }

  const skills = await Skill.find(filter)
    .sort(sortOptions as Record<string, 1 | -1>)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  return skills;
};

export const createSkill = async (
  skillData: Partial<ISkill>,
): Promise<ISkill> => {
  const skill = new Skill(skillData);
  return await skill.save();
};

export const updateSkill = async (
  id: string,
  skillData: Partial<ISkill>,
): Promise<ISkill | null> => {
  return await Skill.findByIdAndUpdate(id, skillData, { new: true });
};

export const deleteSkill = async (id: string): Promise<ISkill | null> => {
  return await Skill.findByIdAndDelete(id);
};
