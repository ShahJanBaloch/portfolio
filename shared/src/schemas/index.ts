import { z } from 'zod';

export const projectSchema = z.object({
  _id: z.string(),
  title: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  imageUrl: z.string().url(),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
});

export const skillSchema = z.object({
  _id: z.string(),
  name: z.string(),
  category: z.string(),
});

export const certificateSchema = z.object({
  _id: z.string(),
  title: z.string(),
  issuer: z.string(),
  date: z.string(),
  url: z.string().url(),
});

export const contactMessageSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
  date: z.string(),
});

export const adminSchema = z.object({
  _id: z.string(),
  username: z.string(),
  password: z.string(),
});