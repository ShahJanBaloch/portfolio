import { useEffect, useState, type FormEvent } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
import type { Skill } from "shared";

const emptyForm = {
  name: "",
  category: "frontend" as Skill["category"],
  description: "",
  published: true,
};

export const AdminSkills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    setLoading(true);
    const res = await api.get<Skill[]>("/skills");
    if (res.success && res.data) {
      setSkills(res.data);
    }
    setLoading(false);
  };

  const openModal = (skill?: Skill) => {
    if (skill) {
      setEditingSkill(skill);
      setFormData({
        name: skill.name,
        category: skill.category,
        description: skill.description ?? "",
        published: skill.published ?? true,
      });
    } else {
      setEditingSkill(null);
      setFormData(emptyForm);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const payload = {
      name: formData.name,
      category: formData.category,
      description: formData.description || undefined,
      published: formData.published,
    };

    if (editingSkill) {
      await api.put(`/skills/${editingSkill._id}`, payload);
    } else {
      await api.post("/skills", payload);
    }
    setIsModalOpen(false);
    loadSkills();
  };

  const deleteSkill = async (id: string) => {
    if (confirm("Delete this skill?")) {
      await api.delete(`/skills/${id}`);
      loadSkills();
    }
  };

  if (loading) {
    return <div className="text-gray-400">Loading skills...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-gray-400">Total: {skills.length} skills</div>
        <button
          onClick={() => openModal()}
          className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          + New Skill
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div key={skill._id} className="bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-white font-medium">{skill.name}</p>
                <p className="text-sm text-gray-500 capitalize">{skill.category}</p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => openModal(skill)}
                  className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors"
                  aria-label="Edit skill"
                >
                  ✏️
                </button>
                <button
                  onClick={() => deleteSkill(skill._id)}
                  className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                  aria-label="Delete skill"
                >
                  🗑️
                </button>
              </div>
            </div>
            <span
              className={`inline-flex rounded-full px-2 py-0.5 text-xs ${
                skill.published
                  ? "bg-green-500/20 text-green-400"
                  : "bg-yellow-500/20 text-yellow-400"
              }`}
            >
              {skill.published ? "Published" : "Draft"}
            </span>
          </div>
        ))}
      </div>

      {skills.length === 0 && <div className="text-center py-12 text-gray-500">No skills yet</div>}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSkill ? "Edit Skill" : "New Skill"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Skill name"
            value={formData.name}
            onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <select
            value={formData.category}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                category: event.target.value as Skill["category"],
              }))
            }
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
          >
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="mobile">Mobile</option>
            <option value="data">Data</option>
            <option value="ai">AI</option>
            <option value="tools">Tools</option>
          </select>
          <textarea
            placeholder="Description (optional)"
            value={formData.description}
            onChange={(event) => setFormData((current) => ({ ...current, description: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none h-20 resize-none"
          />
          <label className="flex items-center gap-2 text-gray-300">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(event) => setFormData((current) => ({ ...current, published: event.target.checked }))}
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

export default AdminSkills;