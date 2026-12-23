import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import type { Skill } from "shared";

export const AdminSkills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <div className="text-gray-400">Loading skills...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-gray-400">Total: {skills.length} skills</div>
        <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
          + New Skill
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div key={skill._id} className="bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">{skill.name}</p>
                <p className="text-sm text-gray-500 capitalize">{skill.category}</p>
              </div>
              <div className="flex gap-1">
                <button className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors">✏️</button>
                <button className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors">🗑️</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminSkills;