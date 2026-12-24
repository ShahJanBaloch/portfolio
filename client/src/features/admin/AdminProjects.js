import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
export const AdminProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "web",
        imageUrl: "",
        liveUrl: "",
        githubUrl: "",
        published: false,
    });
    useEffect(() => {
        loadProjects();
    }, []);
    const loadProjects = async () => {
        setLoading(true);
        const res = await api.get("/projects");
        if (res.success && res.data) {
            setProjects(res.data);
        }
        setLoading(false);
    };
    const openModal = (project) => {
        if (project) {
            setEditingProject(project);
            setFormData({
                title: project.title,
                description: project.description,
                category: project.category,
                imageUrl: project.imageUrl || "",
                liveUrl: project.liveUrl || "",
                githubUrl: project.githubUrl || "",
                published: project.published,
            });
        }
        else {
            setEditingProject(null);
            setFormData({
                title: "",
                description: "",
                category: "web",
                imageUrl: "",
                liveUrl: "",
                githubUrl: "",
                published: false,
            });
        }
        setIsModalOpen(true);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingProject) {
            await api.put(`/projects/${editingProject._id}`, formData);
        }
        else {
            await api.post("/projects", formData);
        }
        setIsModalOpen(false);
        loadProjects();
    };
    const togglePublish = async (project) => {
        await api.put(`/projects/${project._id}`, { published: !project.published });
        loadProjects();
    };
    const deleteProject = async (id) => {
        if (confirm("Delete this project?")) {
            await api.delete(`/projects/${id}`);
            loadProjects();
        }
    };
    const filtered = projects.filter((p) => {
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
        const matchCategory = categoryFilter === "all" || p.category === categoryFilter;
        return matchSearch && matchCategory;
    });
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading projects..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", projects.length, " projects"] }), _jsx("button", { onClick: () => openModal(), className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Project" })] }), _jsxs("div", { className: "flex gap-4", children: [_jsx("input", { type: "text", placeholder: "Search projects...", value: search, onChange: (e) => setSearch(e.target.value), className: "flex-1 px-4 py-2 bg-[#111827] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 outline-none" }), _jsxs("select", { value: categoryFilter, onChange: (e) => setCategoryFilter(e.target.value), className: "px-4 py-2 bg-[#111827] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", children: [_jsx("option", { value: "all", children: "All Categories" }), _jsx("option", { value: "web", children: "Web" }), _jsx("option", { value: "mobile", children: "Mobile" }), _jsx("option", { value: "desktop", children: "Desktop" })] })] }), _jsxs("div", { className: "bg-[#111827] border border-gray-800 rounded-xl overflow-hidden", children: [_jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-[#0a0f1a] border-b border-gray-800", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3 text-left text-sm text-gray-400", children: "Title" }), _jsx("th", { className: "px-4 py-3 text-left text-sm text-gray-400", children: "Category" }), _jsx("th", { className: "px-4 py-3 text-left text-sm text-gray-400", children: "Status" }), _jsx("th", { className: "px-4 py-3 text-right text-sm text-gray-400", children: "Actions" })] }) }), _jsx("tbody", { children: filtered.map((project) => (_jsxs("tr", { className: "border-b border-gray-800 hover:bg-gray-800/30", children: [_jsx("td", { className: "px-4 py-3 text-white", children: project.title }), _jsx("td", { className: "px-4 py-3 text-gray-400 capitalize", children: project.category }), _jsx("td", { className: "px-4 py-3", children: _jsx("button", { onClick: () => togglePublish(project), className: `px-2 py-1 rounded text-xs ${project.published ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`, children: project.published ? "Published" : "Draft" }) }), _jsxs("td", { className: "px-4 py-3 text-right", children: [_jsx("button", { onClick: () => openModal(project), className: "px-2 py-1 text-cyan-400 hover:bg-cyan-500/10 rounded", children: "Edit" }), _jsx("button", { onClick: () => deleteProject(project._id), className: "px-2 py-1 text-red-400 hover:bg-red-500/10 rounded ml-2", children: "Delete" })] })] }, project._id))) })] }), filtered.length === 0 && _jsx("div", { className: "p-8 text-center text-gray-500", children: "No projects found" })] }), _jsx(Modal, { isOpen: isModalOpen, onClose: () => setIsModalOpen(false), title: editingProject ? "Edit Project" : "New Project", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx("input", { type: "text", placeholder: "Title", value: formData.title, onChange: (e) => setFormData({ ...formData, title: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", required: true }), _jsx("textarea", { placeholder: "Description", value: formData.description, onChange: (e) => setFormData({ ...formData, description: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none h-24 resize-none", required: true }), _jsxs("select", { value: formData.category, onChange: (e) => setFormData({ ...formData, category: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", children: [_jsx("option", { value: "web", children: "Web" }), _jsx("option", { value: "mobile", children: "Mobile" }), _jsx("option", { value: "desktop", children: "Desktop" })] }), _jsx("input", { type: "text", placeholder: "Image URL", value: formData.imageUrl, onChange: (e) => setFormData({ ...formData, imageUrl: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none" }), _jsx("input", { type: "url", placeholder: "Live URL", value: formData.liveUrl, onChange: (e) => setFormData({ ...formData, liveUrl: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none" }), _jsx("input", { type: "url", placeholder: "GitHub URL", value: formData.githubUrl, onChange: (e) => setFormData({ ...formData, githubUrl: e.target.value }), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none" }), _jsxs("label", { className: "flex items-center gap-2 text-gray-300", children: [_jsx("input", { type: "checkbox", checked: formData.published, onChange: (e) => setFormData({ ...formData, published: e.target.checked }), className: "rounded" }), "Published"] }), _jsxs("div", { className: "flex gap-3 pt-2", children: [_jsx("button", { type: "button", onClick: () => setIsModalOpen(false), className: "flex-1 px-4 py-2 border border-gray-800 rounded-lg text-gray-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", className: "flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold", children: "Save" })] })] }) })] }));
};
export default AdminProjects;
