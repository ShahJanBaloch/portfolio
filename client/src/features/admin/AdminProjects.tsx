import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import type { Project } from "shared";

export const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    const res = await api.get<Project[]>("/projects");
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

  const togglePublished = async (id: string, current: boolean | undefined) => {
    await api.put(`/projects/${id}`, { published: !current });
    await loadProjects();
  };

  if (loading) {
    return <div className="text-gray-400">Loading projects...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 bg-[#111827] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-[#111827] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Categories</option>
            <option value="web">Web</option>
            <option value="mobile">Mobile</option>
            <option value="ai-iot">AI & IoT</option>
          </select>
        </div>
        <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
          + New Project
        </button>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Project</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Category</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Status</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <tr key={project._id} className="border-b border-gray-800/50 hover:bg-gray-800/20">
                <td className="px-6 py-4">
                  <div>
                    <p className="text-white font-medium">{project.title}</p>
                    <p className="text-sm text-gray-500">{project.slug}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs rounded bg-gray-800 text-gray-300 capitalize">
                    {project.category.replace("-", " ")}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => togglePublished(project._id, project.published)}
                    className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
                      project.published
                        ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                        : "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 text-sm text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors">
                      Edit
                    </button>
                    <button className="px-3 py-1 text-sm text-red-400 hover:bg-red-500/10 rounded transition-colors">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProjects.length === 0 && (
          <div className="p-12 text-center text-gray-500">No projects found</div>
        )}
      </div>
    </div>
  );
};

export default AdminProjects;