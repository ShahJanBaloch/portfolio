import { ReactNode } from "react";
interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<{
        success: boolean;
        message: string;
    }>;
    logout: () => Promise<void>;
    checkAuth: () => Promise<boolean>;
}
export declare const AuthProvider: ({ children }: {
    children: ReactNode;
}) => import("react").JSX.Element;
export declare const useAuth: () => AuthContextType;
export {};
