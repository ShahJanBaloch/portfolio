import Skill, { ISkill } from '../models/Skill';

export const getSkills = async (query: any): Promise<ISkill[]> => {
  const { page = 1, limit = 10, category, search, sort, published } = query;

  const filter: any = {};
  if (category) filter.category = category;
  if (search) filter.name = { $regex: search, $options: 'i' };
  if (published) filter.published = published === 'true';

  const sortOptions: any = {};
  if (sort) {
    const [key, order] = sort.split(':');
    sortOptions[key] = order === 'desc' ? -1 : 1;
  }

  const skills = await Skill.find(filter)
    .sort(sortOptions)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  return skills;
};

export const createSkill = async (skillData: Partial<ISkill>): Promise<ISkill> => {
  const skill = new Skill(skillData);
  return await skill.save();
};

export const updateSkill = async (
  id: string,
  skillData: Partial<ISkill>
): Promise<ISkill | null> => {
  return await Skill.findByIdAndUpdate(id, skillData, { new: true });
};

export const deleteSkill = async (id: string): Promise<ISkill | null> => {
  return await Skill.findByIdAndDelete(id);
};