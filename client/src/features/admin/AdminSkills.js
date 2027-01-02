import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
const emptyForm = {
    name: "",
    category: "frontend",
    description: "",
    published: true,
};
export const AdminSkills = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);
    const [formData, setFormData] = useState(emptyForm);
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
            setFormData({
                name: skill.name,
                category: skill.category,
                description: skill.description ?? "",
                published: skill.published ?? true,
            });
        }
        else {
            setEditingSkill(null);
            setFormData(emptyForm);
        }
        setIsModalOpen(true);
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        const payload = {
            name: formData.name,
            category: formData.category,
            description: formData.description || undefined,
            published: formData.published,
        };
        if (editingSkill) {
            await api.put(`/skills/${editingSkill._id}`, payload);
        }
        else {
            await api.post("/skills", payload);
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
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", skills.length, " skills"] }), _jsx("button", { onClick: () => openModal(), className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Skill" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: skills.map((skill) => (_jsxs("div", { className: "bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors", children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-white font-medium", children: skill.name }), _jsx("p", { className: "text-sm text-gray-500 capitalize", children: skill.category })] }), _jsxs("div", { className: "flex gap-1", children: [_jsx("button", { onClick: () => openModal(skill), className: "p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors", "aria-label": "Edit skill", children: "\u270F\uFE0F" }), _jsx("button", { onClick: () => deleteSkill(skill._id), className: "p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors", "aria-label": "Delete skill", children: "\uD83D\uDDD1\uFE0F" })] })] }), _jsx("span", { className: `inline-flex rounded-full px-2 py-0.5 text-xs ${skill.published
                                ? "bg-green-500/20 text-green-400"
                                : "bg-yellow-500/20 text-yellow-400"}`, children: skill.published ? "Published" : "Draft" })] }, skill._id))) }), skills.length === 0 && _jsx("div", { className: "text-center py-12 text-gray-500", children: "No skills yet" }), _jsx(Modal, { isOpen: isModalOpen, onClose: () => setIsModalOpen(false), title: editingSkill ? "Edit Skill" : "New Skill", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx("input", { type: "text", placeholder: "Skill name", value: formData.name, onChange: (event) => setFormData((current) => ({ ...current, name: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", required: true }), _jsxs("select", { value: formData.category, onChange: (event) => setFormData((current) => ({
                                ...current,
                                category: event.target.value,
                            })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", children: [_jsx("option", { value: "frontend", children: "Frontend" }), _jsx("option", { value: "backend", children: "Backend" }), _jsx("option", { value: "mobile", children: "Mobile" }), _jsx("option", { value: "data", children: "Data" }), _jsx("option", { value: "ai", children: "AI" }), _jsx("option", { value: "tools", children: "Tools" })] }), _jsx("textarea", { placeholder: "Description (optional)", value: formData.description, onChange: (event) => setFormData((current) => ({ ...current, description: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none h-20 resize-none" }), _jsxs("label", { className: "flex items-center gap-2 text-gray-300", children: [_jsx("input", { type: "checkbox", checked: formData.published, onChange: (event) => setFormData((current) => ({ ...current, published: event.target.checked })), className: "rounded" }), "Published"] }), _jsxs("div", { className: "flex gap-3 pt-2", children: [_jsx("button", { type: "button", onClick: () => setIsModalOpen(false), className: "flex-1 px-4 py-2 border border-gray-800 rounded-lg text-gray-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", className: "flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold", children: "Save" })] })] }) })] }));
};
export default AdminSkills;
