import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
const SidebarLink = ({ to, label, icon, active }) => (_jsxs(Link, { to: to, className: `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${active
        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
        : "text-gray-400 hover:text-white hover:bg-gray-800/50"}`, children: [_jsx("span", { className: "text-xl", children: icon }), _jsx("span", { className: "font-medium", children: label })] }));
export const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const handleLogout = async () => {
        await logout();
        navigate("/admin/login");
    };
    const links = [
        { to: "/admin", label: "Dashboard", icon: "📊" },
        { to: "/admin/projects", label: "Projects", icon: "📁" },
        { to: "/admin/skills", label: "Skills", icon: "⚡" },
        { to: "/admin/certificates", label: "Certificates", icon: "🏆" },
        { to: "/admin/messages", label: "Messages", icon: "✉️" },
    ];
    return (_jsxs("div", { className: "min-h-screen bg-[#0a0f1a] flex", children: [_jsxs("aside", { className: `${sidebarOpen ? "w-64" : "w-20"} bg-[#111827] border-r border-gray-800 transition-all duration-300 flex flex-col fixed h-full z-20`, children: [_jsx("div", { className: "p-6 border-b border-gray-800", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center text-white font-bold", children: "S" }), sidebarOpen && (_jsxs("div", { children: [_jsx("h2", { className: "text-white font-semibold", children: "Admin" }), _jsx("p", { className: "text-xs text-gray-500", children: "Portfolio Dashboard" })] }))] }) }), _jsx("nav", { className: "flex-1 p-4 space-y-2", children: links.map((link) => (_jsx(SidebarLink, { to: link.to, label: sidebarOpen ? link.label : "", icon: link.icon, active: location.pathname === link.to }, link.to))) }), _jsxs("div", { className: "p-4 border-t border-gray-800 space-y-2", children: [_jsxs("button", { onClick: () => setSidebarOpen(!sidebarOpen), className: "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all", children: [_jsx("span", { className: "text-xl", children: sidebarOpen ? "◀" : "▶" }), sidebarOpen && _jsx("span", { className: "font-medium", children: "Collapse" })] }), _jsxs("button", { onClick: handleLogout, className: "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all", children: [_jsx("span", { className: "text-xl", children: "\uD83D\uDEAA" }), sidebarOpen && _jsx("span", { className: "font-medium", children: "Logout" })] })] })] }), _jsxs("main", { className: `flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} transition-all duration-300`, children: [_jsx("header", { className: "bg-[#111827] border-b border-gray-800 px-8 py-4 sticky top-0 z-10", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h1", { className: "text-xl font-bold text-white", children: links.find((l) => l.to === location.pathname)?.label || "Dashboard" }), _jsx(Link, { to: "/", target: "_blank", className: "px-4 py-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors", children: "View Site \u2192" })] }) }), _jsx("div", { className: "p-8", children: _jsx(Outlet, {}) })] })] }));
};
export default AdminLayout;
