import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const login = useCallback(async (username, password) => {
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setIsAuthenticated(true);
                return { success: true, message: data.message };
            }
            return { success: false, message: data.message || "Login failed" };
        }
        catch {
            return { success: false, message: "Network error. Please try again." };
        }
    }, []);
    const logout = useCallback(async () => {
        try {
            await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });
        }
        finally {
            setIsAuthenticated(false);
        }
    }, []);
    const checkAuth = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/auth/check", { credentials: "include" });
            const isAuth = res.ok;
            setIsAuthenticated(isAuth);
            setIsLoading(false);
            return isAuth;
        }
        catch {
            setIsAuthenticated(false);
            setIsLoading(false);
            return false;
        }
    }, []);
    useEffect(() => {
        checkAuth();
    }, [checkAuth]);
    return (_jsx(AuthContext.Provider, { value: { isAuthenticated, isLoading, login, logout, checkAuth }, children: children }));
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context)
        throw new Error("useAuth must be used within AuthProvider");
    return context;
};
