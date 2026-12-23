import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
export const AdminCertificates = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        loadCertificates();
    }, []);
    const loadCertificates = async () => {
        setLoading(true);
        const res = await api.get("/certificates");
        if (res.success && res.data) {
            setCertificates(res.data);
        }
        setLoading(false);
    };
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading certificates..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", certificates.length, " certificates"] }), _jsx("button", { className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Certificate" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: certificates.map((cert) => (_jsx("div", { className: "bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors", children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-white font-medium", children: cert.title }), _jsx("p", { className: "text-sm text-gray-500", children: cert.issuer }), _jsx("p", { className: "text-xs text-gray-600 mt-1", children: cert.date })] }), _jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("button", { className: "p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors", children: "\u270F\uFE0F" }), _jsx("button", { className: "p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors", children: "\uD83D\uDDD1\uFE0F" })] })] }) }, cert._id))) })] }));
};
export default AdminCertificates;
