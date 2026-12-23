import { z } from "zod";

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required"),
    slug: z.string().min(1, "Slug is required"),
    shortDescription: z.string().min(1, "Short description is required"),
    description: z.string().min(1, "Description is required"),
    category: z.enum(["web", "mobile", "ai-iot"]),
    technologies: z
      .array(z.string())
      .min(1, "At least one technology is required"),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    thumbnail: z.string().url().optional(),
    problem: z.string().optional(),
    solution: z.string().optional(),
    features: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
    published: z.boolean().optional(),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required").optional(),
    slug: z.string().min(1, "Slug is required").optional(),
    shortDescription: z
      .string()
      .min(1, "Short description is required")
      .optional(),
    description: z.string().min(1, "Description is required").optional(),
    category: z.enum(["web", "mobile", "ai-iot"]).optional(),
    technologies: z
      .array(z.string())
      .min(1, "At least one technology is required")
      .optional(),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    thumbnail: z.string().url().optional(),
    problem: z.string().optional(),
    solution: z.string().optional(),
    features: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
    published: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid project ID"),
  }),
});
