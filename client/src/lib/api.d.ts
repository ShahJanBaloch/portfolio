import type { Certificate, ContactMessage, Project, Skill } from "shared";
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T | null;
}
export declare const http: import("axios").AxiosInstance;
export declare function getProjects(signal?: AbortSignal): Promise<Project[]>;
export declare function getProject(slug: string, signal?: AbortSignal): Promise<Project>;
export declare function getSkills(signal?: AbortSignal): Promise<Skill[]>;
export declare function getCertificates(signal?: AbortSignal): Promise<Certificate[]>;
export interface ContactPayload {
    name: string;
    email: string;
    subject: string;
    message: string;
    honeypot?: string;
}
export declare function submitContactMessage(payload: ContactPayload): Promise<ContactMessage>;
