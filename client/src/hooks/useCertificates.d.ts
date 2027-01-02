export declare function useCertificates(): {
    certificates: {
        _id: string;
        title: string;
        issuer: string;
        issueDate: string;
        description?: string | undefined;
        category?: string | undefined;
        imageUrl?: string | undefined;
        verificationUrl?: string | undefined;
    }[];
    loading: boolean;
    error: string | null;
    reload: () => void;
};
