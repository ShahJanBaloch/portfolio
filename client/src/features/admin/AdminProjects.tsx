import { useEffect, useState, type FormEvent } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
import type { Project } from "shared";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const emptyForm = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  category: "web" as Project["category"],
  technologies: "",
  githubUrl: "",
  liveUrl: "",
  thumbnail: "",
  featured: false,
  published: false,
};

export const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState(emptyForm);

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

  const openModal = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        slug: project.slug,
        shortDescription: project.shortDescription,
        description: project.description,
        category: project.category,
        technologies: project.technologies.join(", "),
        githubUrl: project.githubUrl ?? "",
        liveUrl: project.liveUrl ?? "",
        thumbnail: project.thumbnail ?? "",
        featured: project.featured ?? false,
        published: project.published ?? true,
      });
    } else {
      setEditingProject(null);
      setFormData(emptyForm);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const technologies = formData.technologies
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean);

    const payload = {
      title: formData.title,
      slug: editingProject?.slug || slugify(formData.title),
      shortDescription: formData.shortDescription,
      description: formData.description,
      category: formData.category,
      technologies,
      githubUrl: formData.githubUrl || undefined,
      liveUrl: formData.liveUrl || undefined,
      thumbnail: formData.thumbnail || undefined,
      featured: formData.featured,
      published: formData.published,
    };

    if (editingProject) {
      await api.put(`/projects/${editingProject._id}`, payload);
    } else {
      await api.post("/projects", payload);
    }
    setIsModalOpen(false);
    loadProjects();
  };

  const togglePublish = async (project: Project) => {
    await api.put(`/projects/${project._id}`, {
      published: !(project.published ?? true),
    });
    loadProjects();
  };

  const deleteProject = async (id: string) => {
    if (confirm("Delete this project?")) {
      await api.delete(`/projects/${id}`);
      loadProjects();
    }
  };

  const filtered = projects.filter((project) => {
    const matchSearch = project.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      categoryFilter === "all" || project.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  if (loading) {
    return <div className="text-gray-400">Loading projects...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-gray-400">Total: {projects.length} projects</div>
        <button
          onClick={() => openModal()}
          className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          + New Project
        </button>
      </div>

      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="flex-1 px-4 py-2 bg-[#111827] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 outline-none"
        />
        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="px-4 py-2 bg-[#111827] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
        >
          <option value="all">All Categories</option>
          <option value="web">Web</option>
          <option value="mobile">Mobile</option>
          <option value="ai-iot">AI / IoT</option>
        </select>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#0a0f1a] border-b border-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-sm text-gray-400">Title</th>
              <th className="px-4 py-3 text-left text-sm text-gray-400">Category</th>
              <th className="px-4 py-3 text-left text-sm text-gray-400">Status</th>
              <th className="px-4 py-3 text-right text-sm text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((project) => (
              <tr key={project._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                <td className="px-4 py-3 text-white">{project.title}</td>
                <td className="px-4 py-3 text-gray-400 capitalize">{project.category}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => togglePublish(project)}
                    className={`px-2 py-1 rounded text-xs ${
                      project.published
                        ? "bg-green-500/20 text-green-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => openModal(project)}
                    className="px-2 py-1 text-cyan-400 hover:bg-cyan-500/10 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProject(project._id)}
                    className="px-2 py-1 text-red-400 hover:bg-red-500/10 rounded ml-2"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-gray-500">No projects found</div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? "Edit Project" : "New Project"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(event) =>
              setFormData((current) => ({ ...current, title: event.target.value }))
            }
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <input
            type="text"
            placeholder="Slug (auto-generated if blank)"
            value={formData.slug}
            onChange={(event) =>
              setFormData((current) => ({ ...current, slug: event.target.value }))
            }
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
          />
          <input
            type="text"
            placeholder="Short description"
            value={formData.shortDescription}
            onChange={(event) =>
              setFormData((current) => ({ ...current, shortDescription: event.target.value }))
            }
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <textarea
            placeholder="Full description"
            value={formData.description}
            onChange={(event) =>
              setFormData((current) => ({ ...current, description: event.target.value }))
            }
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none h-24 resize-none"
            required
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={formData.category}
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  category: event.target.value as Project["category"],
                }))
              }
              className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            >
              <option value="web">Web</option>
              <option value="mobile">Mobile</option>
              <option value="ai-iot">AI / IoT</option>
            </select>
            <input
              type="text"
              placeholder="Technologies (comma separated)"
              value={formData.technologies}
              onChange={(event) =>
                setFormData((current) => ({ ...current, technologies: event.target.value }))
              }
              className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="url"
              placeholder="Image URL"
              value={formData.thumbnail}
              onChange={(event) =>
                setFormData((current) => ({ ...current, thumbnail: event.target.value }))
              }
              className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            />
            <input
              type="url"
              placeholder="Live URL"
              value={formData.liveUrl}
              onChange={(event) =>
                setFormData((current) => ({ ...current, liveUrl: event.target.value }))
              }
              className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            />
          </div>
          <input
            type="url"
            placeholder="GitHub URL"
            value={formData.githubUrl}
            onChange={(event) =>
              setFormData((current) => ({ ...current, githubUrl: event.target.value }))
            }
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
          />
          <label className="flex items-center gap-2 text-gray-300">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(event) =>
                setFormData((current) => ({ ...current, featured: event.target.checked }))
              }
              className="rounded"
            />
            Featured
          </label>
          <label className="flex items-center gap-2 text-gray-300">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(event) =>
                setFormData((current) => ({ ...current, published: event.target.checked }))
              }
              className="rounded"
            />
            Published
          </label>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-4 py-2 border border-gray-800 rounded-lg text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProjects;