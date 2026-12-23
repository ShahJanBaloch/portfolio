import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
export const AdminLogin = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login, isAuthenticated, isLoading: authLoading } = useAuth();
    useEffect(() => {
        if (isAuthenticated && !authLoading) {
            navigate("/admin/projects");
        }
    }, [isAuthenticated, authLoading, navigate]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        const result = await login(username, password);
        setLoading(false);
        if (result.success) {
            navigate("/admin/projects");
        }
        else {
            setError(result.message);
        }
    };
    if (authLoading) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-[#0a0f1a]", children: _jsx("div", { className: "text-cyan-400 text-lg", children: "Loading..." }) }));
    }
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-[#0a0f1a] px-4", children: _jsx("div", { className: "w-full max-w-md", children: _jsxs("div", { className: "bg-[#111827] border border-cyan-500/20 rounded-xl p-8 shadow-2xl shadow-cyan-500/5", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx("h1", { className: "text-3xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent", children: "Admin Dashboard" }), _jsx("p", { className: "text-gray-400 mt-2", children: "Sign in to manage your portfolio" })] }), error && (_jsx("div", { className: "mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg", children: _jsx("p", { className: "text-red-400 text-sm", children: error }) })), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "username", className: "block text-sm font-medium text-gray-300 mb-2", children: "Username" }), _jsx("input", { id: "username", type: "text", value: username, onChange: (e) => setUsername(e.target.value), className: "w-full px-4 py-3 bg-[#0a0f1a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors", placeholder: "Enter your username", required: true, disabled: loading })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "password", className: "block text-sm font-medium text-gray-300 mb-2", children: "Password" }), _jsx("input", { id: "password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: "w-full px-4 py-3 bg-[#0a0f1a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors", placeholder: "Enter your password", required: true, disabled: loading })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full py-3 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed", children: loading ? "Signing in..." : "Sign In" })] })] }) }) }));
};
export default AdminLogin;
