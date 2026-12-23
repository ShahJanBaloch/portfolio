import { z } from "zod";

export const createSkillSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required"),
    category: z.enum(["frontend", "backend", "mobile", "data", "ai", "tools"]),
    description: z.string().optional(),
    icon: z.string().optional(),
    displayOrder: z.number().optional(),
    published: z.boolean().optional(),
  }),
});

export const updateSkillSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").optional(),
    category: z
      .enum(["frontend", "backend", "mobile", "data", "ai", "tools"])
      .optional(),
    description: z.string().optional(),
    icon: z.string().optional(),
    displayOrder: z.number().optional(),
    published: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid skill ID"),
  }),
});
