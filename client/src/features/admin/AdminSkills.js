import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
export const AdminSkills = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        loadSkills();
    }, []);
    const loadSkills = async () => {
        setLoading(true);
        const res = await api.get("/skills");
        if (res.success && res.data) {
            setSkills(res.data);
        }
        setLoading(false);
    };
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading skills..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", skills.length, " skills"] }), _jsx("button", { className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Skill" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: skills.map((skill) => (_jsx("div", { className: "bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-white font-medium", children: skill.name }), _jsx("p", { className: "text-sm text-gray-500 capitalize", children: skill.category })] }), _jsxs("div", { className: "flex gap-1", children: [_jsx("button", { className: "p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors", children: "\u270F\uFE0F" }), _jsx("button", { className: "p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors", children: "\uD83D\uDDD1\uFE0F" })] })] }) }, skill._id))) })] }));
};
export default AdminSkills;
