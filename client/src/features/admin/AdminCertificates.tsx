import { useEffect, useState, type FormEvent } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
import type { Certificate } from "shared";

const emptyForm = {
  title: "",
  issuer: "",
  issueDate: "",
  imageUrl: "",
  verificationUrl: "",
  description: "",
};

export const AdminCertificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);
  const [formData, setFormData] = useState(emptyForm);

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

  const openModal = (cert?: Certificate) => {
    if (cert) {
      setEditingCert(cert);
      setFormData({
        title: cert.title,
        issuer: cert.issuer,
        issueDate: cert.issueDate,
        imageUrl: cert.imageUrl ?? "",
        verificationUrl: cert.verificationUrl ?? "",
        description: cert.description ?? "",
      });
    } else {
      setEditingCert(null);
      setFormData(emptyForm);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const payload = {
      title: formData.title,
      issuer: formData.issuer,
      issueDate: formData.issueDate,
      imageUrl: formData.imageUrl || undefined,
      verificationUrl: formData.verificationUrl || undefined,
      description: formData.description || undefined,
    };

    if (editingCert) {
      await api.put(`/certificates/${editingCert._id}`, payload);
    } else {
      await api.post("/certificates", payload);
    }
    setIsModalOpen(false);
    loadCertificates();
  };

  const deleteCert = async (id: string) => {
    if (confirm("Delete this certificate?")) {
      await api.delete(`/certificates/${id}`);
      loadCertificates();
    }
  };

  if (loading) {
    return <div className="text-gray-400">Loading certificates...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-gray-400">Total: {certificates.length} certificates</div>
        <button
          onClick={() => openModal()}
          className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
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
                <p className="text-xs text-gray-600 mt-1">{cert.issueDate}</p>
              </div>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => openModal(cert)}
                  className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors"
                  aria-label="Edit certificate"
                >
                  ✏️
                </button>
                <button
                  onClick={() => deleteCert(cert._id)}
                  className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                  aria-label="Delete certificate"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {certificates.length === 0 && (
        <div className="text-center py-12 text-gray-500">No certificates yet</div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCert ? "Edit Certificate" : "New Certificate"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Certificate title"
            value={formData.title}
            onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <input
            type="text"
            placeholder="Issuer"
            value={formData.issuer}
            onChange={(event) => setFormData((current) => ({ ...current, issuer: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <input
            type="month"
            value={formData.issueDate}
            onChange={(event) => setFormData((current) => ({ ...current, issueDate: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
            required
          />
          <input
            type="url"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={(event) => setFormData((current) => ({ ...current, imageUrl: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
          />
          <input
            type="url"
            placeholder="Credential URL"
            value={formData.verificationUrl}
            onChange={(event) => setFormData((current) => ({ ...current, verificationUrl: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none"
          />
          <textarea
            placeholder="Description (optional)"
            value={formData.description}
            onChange={(event) => setFormData((current) => ({ ...current, description: event.target.value }))}
            className="w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none h-20 resize-none"
          />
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

export default AdminCertificates;