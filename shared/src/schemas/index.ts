import { z } from 'zod';

export const projectSchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  category: z.enum(['web', 'mobile', 'ai-iot']),
  technologies: z.array(z.string()),
  githubUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  thumbnail: z.string().url().optional(),
  problem: z.string().optional(),
  solution: z.string().optional(),
  features: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
});

export const skillSchema = z.object({
  _id: z.string(),
  name: z.string(),
  category: z.enum(['frontend', 'backend', 'mobile', 'data', 'ai', 'tools']),
  description: z.string().optional(),
  icon: z.string().optional(),
  displayOrder: z.number().optional(),
  published: z.boolean().optional(),
});

export const certificateSchema = z.object({
  _id: z.string(),
  title: z.string(),
  issuer: z.string(),
  issueDate: z.string(),
  imageUrl: z.string().url().optional(),
  verificationUrl: z.string().url().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
});

export const contactMessageSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email(),
  subject: z.string(),
  message: z.string(),
  date: z.string(),
});

export const adminSchema = z.object({
  _id: z.string(),
  username: z.string(),
  password: z.string(),
});