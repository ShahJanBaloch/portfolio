import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
const ProtectedRoute = () => {
    const { isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate("/admin/login");
        }
    }, [isAuthenticated, isLoading, navigate]);
    if (isLoading) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-[#0a0f1a]", children: _jsx("div", { className: "text-cyan-400 text-lg", children: "Loading..." }) }));
    }
    return isAuthenticated ? _jsx(Outlet, {}) : _jsx(Navigate, { to: "/admin/login" });
};
export default ProtectedRoute;
