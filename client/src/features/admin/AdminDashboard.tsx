import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";

interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  totalSkills: number;
  totalCertificates: number;
  totalMessages: number;
  unreadMessages: number;
}

export const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    const res = await api.get<DashboardStats>("/stats");
    if (res.success && res.data) {
      setStats(res.data);
    }
    setLoading(false);
  };

  const handleSeed = async () => {
    setSeeding(true);
    await api.post("/seed", {});
    await loadStats();
    setSeeding(false);
  };

  if (loading) {
    return <div className="text-gray-400">Loading dashboard...</div>;
  }

  const cards = [
    { label: "Total Projects", value: stats?.totalProjects || 0, color: "from-cyan-500 to-cyan-600", icon: "📁" },
    { label: "Published", value: stats?.publishedProjects || 0, color: "from-green-500 to-green-600", icon: "✅" },
    { label: "Skills", value: stats?.totalSkills || 0, color: "from-violet-500 to-violet-600", icon: "⚡" },
    { label: "Certificates", value: stats?.totalCertificates || 0, color: "from-yellow-500 to-yellow-600", icon: "🏆" },
    { label: "Messages", value: stats?.totalMessages || 0, color: "from-pink-500 to-pink-600", icon: "✉️" },
    { label: "Unread", value: stats?.unreadMessages || 0, color: "from-red-500 to-red-600", icon: "🔔" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-gray-400 mt-1">Real-time portfolio statistics</p>
        </div>
        <button
          onClick={handleSeed}
          disabled={seeding}
          className="px-6 py-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {seeding ? "Seeding..." : "Seed Sample Data"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-[#111827] border border-gray-800 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{card.label}</p>
                <p className="text-4xl font-bold text-white mt-2">{card.value}</p>
              </div>
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-2xl`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;