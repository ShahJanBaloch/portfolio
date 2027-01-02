export declare function useProject(slug: string | undefined): {
    project: {
        _id: string;
        title: string;
        slug: string;
        shortDescription: string;
        description: string;
        category: "web" | "mobile" | "ai-iot";
        technologies: string[];
        githubUrl?: string | undefined;
        liveUrl?: string | undefined;
        thumbnail?: string | undefined;
        problem?: string | undefined;
        solution?: string | undefined;
        features?: string[] | undefined;
        featured?: boolean | undefined;
        published?: boolean | undefined;
    } | null;
    loading: boolean;
    error: string | null;
    reload: () => void;
};
