import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
export const AdminProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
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
    const filteredProjects = projects.filter((p) => {
        const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === "all" || p.category === filter;
        return matchesSearch && matchesFilter;
    });
    const togglePublished = async (id, current) => {
        await api.put(`/projects/${id}`, { published: !current });
        await loadProjects();
    };
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading projects..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex gap-4", children: [_jsx("input", { type: "text", placeholder: "Search projects...", value: search, onChange: (e) => setSearch(e.target.value), className: "px-4 py-2 bg-[#111827] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500" }), _jsxs("select", { value: filter, onChange: (e) => setFilter(e.target.value), className: "px-4 py-2 bg-[#111827] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500", children: [_jsx("option", { value: "all", children: "All Categories" }), _jsx("option", { value: "web", children: "Web" }), _jsx("option", { value: "mobile", children: "Mobile" }), _jsx("option", { value: "ai-iot", children: "AI & IoT" })] })] }), _jsx("button", { className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Project" })] }), _jsxs("div", { className: "bg-[#111827] border border-gray-800 rounded-xl overflow-hidden", children: [_jsxs("table", { className: "w-full", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-gray-800", children: [_jsx("th", { className: "text-left px-6 py-4 text-sm font-medium text-gray-400", children: "Project" }), _jsx("th", { className: "text-left px-6 py-4 text-sm font-medium text-gray-400", children: "Category" }), _jsx("th", { className: "text-left px-6 py-4 text-sm font-medium text-gray-400", children: "Status" }), _jsx("th", { className: "text-right px-6 py-4 text-sm font-medium text-gray-400", children: "Actions" })] }) }), _jsx("tbody", { children: filteredProjects.map((project) => (_jsxs("tr", { className: "border-b border-gray-800/50 hover:bg-gray-800/20", children: [_jsx("td", { className: "px-6 py-4", children: _jsxs("div", { children: [_jsx("p", { className: "text-white font-medium", children: project.title }), _jsx("p", { className: "text-sm text-gray-500", children: project.slug })] }) }), _jsx("td", { className: "px-6 py-4", children: _jsx("span", { className: "px-2 py-1 text-xs rounded bg-gray-800 text-gray-300 capitalize", children: project.category.replace("-", " ") }) }), _jsx("td", { className: "px-6 py-4", children: _jsx("button", { onClick: () => togglePublished(project._id, project.published), className: `px-3 py-1 text-xs rounded-full font-medium transition-colors ${project.published
                                                    ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                                                    : "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30"}`, children: project.published ? "Published" : "Draft" }) }), _jsx("td", { className: "px-6 py-4 text-right", children: _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx("button", { className: "px-3 py-1 text-sm text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors", children: "Edit" }), _jsx("button", { className: "px-3 py-1 text-sm text-red-400 hover:bg-red-500/10 rounded transition-colors", children: "Delete" })] }) })] }, project._id))) })] }), filteredProjects.length === 0 && (_jsx("div", { className: "p-12 text-center text-gray-500", children: "No projects found" }))] })] }));
};
export default AdminProjects;
