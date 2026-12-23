import { z } from "zod";

export const createCertificateSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required"),
    issuer: z.string().min(1, "Issuer is required"),
    issueDate: z.string().min(1, "Issue date is required"),
    category: z.string().optional(),
    imageUrl: z.string().url().optional(),
    verificationUrl: z.string().url().optional(),
    description: z.string().optional(),
  }),
});

export const updateCertificateSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required").optional(),
    issuer: z.string().min(1, "Issuer is required").optional(),
    issueDate: z.string().min(1, "Issue date is required").optional(),
    category: z.string().optional(),
    imageUrl: z.string().url().optional(),
    verificationUrl: z.string().url().optional(),
    description: z.string().optional(),
  }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid certificate ID"),
  }),
});
