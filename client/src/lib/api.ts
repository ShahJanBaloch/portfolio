import axios from "axios";
import type {
  Certificate,
  ContactMessage,
  Project,
  Skill,
} from "shared";

const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, "")}/api`
  : "/api";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

export const http = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.response.use(
  (response) => {
    const payload = response.data as ApiResponse<unknown> | undefined;
    if (!payload?.success) {
      return Promise.reject(new Error(payload?.message || "Request failed"));
    }
    return response;
  },
  (error) => {
    if (axios.isAxiosError<ApiResponse<unknown>>(error)) {
      const message =
        error.response?.data?.message ?? error.message ?? "Network error";
      return Promise.reject(new Error(message));
    }
    return Promise.reject(new Error("Network error. Please try again."));
  },
);

async function request<T>(path: string, config?: Record<string, unknown>): Promise<T> {
  const response = await http.get<ApiResponse<T>>(path, config);
  return response.data.data as T;
}

export function getProjects(signal?: AbortSignal): Promise<Project[]> {
  return request<Project[]>("/projects", { signal }).then((projects) =>
    projects.filter((project) => project.published !== false),
  );
}

export function getProject(slug: string, signal?: AbortSignal): Promise<Project> {
  return request<Project>(`/projects/${encodeURIComponent(slug)}`, { signal });
}

export function getSkills(signal?: AbortSignal): Promise<Skill[]> {
  return request<Skill[]>("/skills", { signal, params: { published: "true" } }).then(
    (skills) => skills.filter((skill) => skill.published !== false),
  );
}

export function getCertificates(signal?: AbortSignal): Promise<Certificate[]> {
  return request<Certificate[]>("/certificates", { signal });
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export function submitContactMessage(
  payload: ContactPayload,
): Promise<ContactMessage> {
  return http.post<ApiResponse<ContactMessage>>("/contact", payload).then(
    (response) => response.data.data as ContactMessage,
  );
}