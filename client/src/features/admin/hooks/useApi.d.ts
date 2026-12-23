export declare const api: {
    get: <T>(endpoint: string) => Promise<{
        success: boolean;
        data: T | null;
        message: string;
    }>;
    post: <T>(endpoint: string, body: unknown) => Promise<{
        success: boolean;
        data: T | null;
        message: string;
    }>;
    put: <T>(endpoint: string, body: unknown) => Promise<{
        success: boolean;
        data: T | null;
        message: string;
    }>;
    delete: <T>(endpoint: string) => Promise<{
        success: boolean;
        data: T | null;
        message: string;
    }>;
};
