export declare function useSkills(): {
    skills: {
        _id: string;
        category: "mobile" | "frontend" | "backend" | "data" | "ai" | "tools";
        name: string;
        description?: string | undefined;
        published?: boolean | undefined;
        icon?: string | undefined;
        displayOrder?: number | undefined;
    }[];
    loading: boolean;
    error: string | null;
    reload: () => void;
};
