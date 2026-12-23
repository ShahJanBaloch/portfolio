interface FetchOptions {
  method?: string;
  body?: unknown;
}

async function fetchApi<T>(endpoint: string, options: FetchOptions = {}): Promise<{ success: boolean; data: T | null; message: string }> {
  try {
    const res = await fetch(`/api${endpoint}`, {
      method: options.method || "GET",
      headers: options.body ? { "Content-Type": "application/json" } : {},
      credentials: "include",
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const data = (await res.json()) as { success: boolean; message: string; data: T | null };

    if (!res.ok) {
      return { success: false, data: null, message: data.message || "Request failed" };
    }

    return { success: true, data: data.data, message: data.message || "" };
  } catch {
    return { success: false, data: null, message: "Network error. Please try again." };
  }
}

export const api = {
  get: <T>(endpoint: string) => fetchApi<T>(endpoint),
  post: <T>(endpoint: string, body: unknown) => fetchApi<T>(endpoint, { method: "POST", body }),
  put: <T>(endpoint: string, body: unknown) => fetchApi<T>(endpoint, { method: "PUT", body }),
  delete: <T>(endpoint: string) => fetchApi<T>(endpoint, { method: "DELETE" }),
};