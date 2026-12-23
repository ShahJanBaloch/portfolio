import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import type { Certificate } from "shared";

export const AdminCertificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    setLoading(true);
    const res = await api.get<Certificate[]>("/certificates");
    if (res.success && res.data) {
      setCertificates(res.data);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="text-gray-400">Loading certificates...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-gray-400">Total: {certificates.length} certificates</div>
        <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
          + New Certificate
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certificates.map((cert) => (
          <div key={cert._id} className="bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-white font-medium">{cert.title}</p>
                <p className="text-sm text-gray-500">{cert.issuer}</p>
                <p className="text-xs text-gray-600 mt-1">{cert.date}</p>
              </div>
              <div className="flex flex-col gap-1">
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

export default AdminCertificates;