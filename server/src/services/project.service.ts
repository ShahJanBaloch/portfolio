import Project, { IProject } from "../models/Project";

interface GetProjectsQuery {
  page?: string | number;
  limit?: string | number;
  category?: string;
  search?: string;
  sort?: string;
  published?: string;
}

export const getProjects = async (
  query: GetProjectsQuery,
): Promise<IProject[]> => {
  const { page = 1, limit = 10, category, search, sort, published } = query;

  const filter: Record<string, unknown> = {};
  if (category) filter.category = category;
  if (search) filter.title = { $regex: search, $options: "i" };
  if (published) filter.published = published === "true";

  const sortOptions: Record<string, 1 | -1> = {};
  if (sort) {
    const [key, order] = sort.split(":");
    sortOptions[key] = order === "desc" ? -1 : 1;
  }

  const projects = await Project.find(filter)
    .sort(sortOptions as Record<string, 1 | -1>)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  return projects;
};

export const getProjectBySlug = async (
  slug: string,
): Promise<IProject | null> => {
  return await Project.findOne({ slug });
};

export const createProject = async (
  projectData: Partial<IProject>,
): Promise<IProject> => {
  const project = new Project(projectData);
  return await project.save();
};

export const updateProject = async (
  id: string,
  projectData: Partial<IProject>,
): Promise<IProject | null> => {
  return await Project.findByIdAndUpdate(id, projectData, { new: true });
};

export const deleteProject = async (id: string): Promise<IProject | null> => {
  return await Project.findByIdAndDelete(id);
};
