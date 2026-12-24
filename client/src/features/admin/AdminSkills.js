import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
export const AdminSkills = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);
    const [formData, setFormData] = useState({ name: "", category: "frontend", level: 80 });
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
    const openModal = (skill) => {
        if (skill) {
            setEditingSkill(skill);
            setFormData({ name: skill.name, category: skill.category, level: skill.level });
        }
        else {
            setEditingSkill(null);
            setFormData({ name: "", category: "frontend", level: 80 });
        }
        setIsModalOpen(true);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingSkill) {
            await api.put(`/skills/${editingSkill._id}`, formData);
        }
        else {
            await api.post("/skills", formData);
        }
        setIsModalOpen(false);
        loadSkills();
    };
    const deleteSkill = async (id) => {
        if (confirm("Delete this skill?")) {
            await api.delete(`/skills/${id}`);
            loadSkills();
        }
    };
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading skills..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", skills.length, " skills"] }), _jsx("button", { onClick: () => openModal(), className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Skill" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: skills.map((skill) => (_jsxs("div", { className: "bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors", children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-white font-medium", children: skill.name }), _jsx("p", { className: "text-sm text-gray-500 capitalize", children: skill.category })] }), _jsxs("div", { className: "flex gap-1", children: [_jsx("button", { onClick: () => openModal(skill), className: "p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors", children: "\u270F\uFE0F" }), _jsx("button", { onClick: () => deleteSkill(skill._id), className: "p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors", children: "\uD83D\uDDD1\uFE0F" })] })] }), _jsx("div", { className: "w-full bg-gray-800 rounded-full h-2", children: _jsx("div", { className: "bg-gradient-to-r from-cyan-500 to-violet-500 h-2 rounded-full", style: { width: `${skill.level}%` } }) })] }, skill._id))) }), skills.length === 0 && _jsx("div", { className: "text-center py-12 text-gray-500", children: "No skills yet" }), _jsx(Modal, { isOpen: isModalOpen, onClose: () => setIsModalOpen(false), title: editingSkill ? "Edit Skill" : "New Skill", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx("input", { type: "text", placeholder: "Skill name", value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", required: true }), _jsxs("select", { value: formData.category, onChange: (e) => setFormData({ ...formData, category: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", children: [_jsx("option", { value: "frontend", children: "Frontend" }), _jsx("option", { value: "backend", children: "Backend" }), _jsx("option", { value: "tools", children: "Tools" }), _jsx("option", { value: "other", children: "Other" })] }), _jsxs("div", { children: [_jsxs("label", { className: "text-gray-400 text-sm", children: ["Level: ", formData.level, "%"] }), _jsx("input", { type: "range", min: "10", max: "100", value: formData.level, onChange: (e) => setFormData({ ...formData, level: parseInt(e.target.value) }), className: "w-full" })] }), _jsxs("div", { className: "flex gap-3 pt-2", children: [_jsx("button", { type: "button", onClick: () => setIsModalOpen(false), className: "flex-1 px-4 py-2 border border-gray-800 rounded-lg text-gray-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", className: "flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold", children: "Save" })] })] }) })] }));
};
export default AdminSkills;
