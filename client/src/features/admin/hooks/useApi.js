async function fetchApi(endpoint, options = {}) {
    try {
        const res = await fetch(`/api${endpoint}`, {
            method: options.method || "GET",
            headers: options.body ? { "Content-Type": "application/json" } : {},
            credentials: "include",
            body: options.body ? JSON.stringify(options.body) : undefined,
        });
        const data = (await res.json());
        if (!res.ok) {
            return { success: false, data: null, message: data.message || "Request failed" };
        }
        return { success: true, data: data.data, message: data.message || "" };
    }
    catch {
        return { success: false, data: null, message: "Network error. Please try again." };
    }
}
export const api = {
    get: (endpoint) => fetchApi(endpoint),
    post: (endpoint, body) => fetchApi(endpoint, { method: "POST", body }),
    put: (endpoint, body) => fetchApi(endpoint, { method: "PUT", body }),
    delete: (endpoint) => fetchApi(endpoint, { method: "DELETE" }),
};
