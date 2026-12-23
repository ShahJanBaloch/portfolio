import { z } from 'zod';
import { 
  projectSchema, 
  skillSchema, 
  certificateSchema, 
  contactMessageSchema, 
  adminSchema 
} from '../schemas';

export type Project = z.infer<typeof projectSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type Certificate = z.infer<typeof certificateSchema>;
export type ContactMessage = z.infer<typeof contactMessageSchema>;
export type Admin = z.infer<typeof adminSchema>;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

export interface AuthResponse {
  token: string;
}