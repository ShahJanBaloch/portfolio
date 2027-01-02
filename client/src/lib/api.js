import axios from "axios";
const API_BASE = import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL.replace(/\/$/, "")}/api`
    : "/api";
export const http = axios.create({
    baseURL: API_BASE,
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});
http.interceptors.response.use((response) => {
    const payload = response.data;
    if (!payload?.success) {
        return Promise.reject(new Error(payload?.message || "Request failed"));
    }
    return response;
}, (error) => {
    if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message ?? error.message ?? "Network error";
        return Promise.reject(new Error(message));
    }
    return Promise.reject(new Error("Network error. Please try again."));
});
async function request(path, config) {
    const response = await http.get(path, config);
    return response.data.data;
}
export function getProjects(signal) {
    return request("/projects", { signal }).then((projects) => projects.filter((project) => project.published !== false));
}
export function getProject(slug, signal) {
    return request(`/projects/${encodeURIComponent(slug)}`, { signal });
}
export function getSkills(signal) {
    return request("/skills", { signal, params: { published: "true" } }).then((skills) => skills.filter((skill) => skill.published !== false));
}
export function getCertificates(signal) {
    return request("/certificates", { signal });
}
export function submitContactMessage(payload) {
    return http.post("/contact", payload).then((response) => response.data.data);
}
