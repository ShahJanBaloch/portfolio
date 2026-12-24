import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
import type { Skill } from "shared";

export const AdminSkills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [formData, setFormData] = useState({ name: "", category: "frontend", level: 80 });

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
      setFormData({ name: skill.name, category: skill.category, level: skill.level });
    } else {
      setEditingSkill(null);
      setFormData({ name: "", category: "frontend", level: 80 });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSkill) {
      await api.put(`/skills/${editingSkill._id}`, formData);
    } else {
      await api.post("/skills", formData);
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
        <button onClick={() => openModal()} className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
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
                <button onClick={() => openModal(skill)} className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors">✏️</button>
                <button onClick={() => deleteSkill(skill._id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors">🗑️</button>
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div className="bg-gradient-to-r from-cyan-500 to-violet-500 h-2 rounded-full" style={{ width: `${skill.level}%` }} />
            </div>
          </div>
        ))}
      </div>

      {skills.length === 0 && <div className="text-center py-12 text-gray-500">No skills yet</div>}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingSkill ? "Edit Skill" : "New Skill"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Skill name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
          >
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="tools">Tools</option>
            <option value="other">Other</option>
          </select>
          <div>
            <label className="text-gray-400 text-sm">Level: {formData.level}%</label>
            <input
              type="range"
              min="10"
              max="100"
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 border border-gray-800 rounded-lg text-gray-400 hover:text-white">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSkills;