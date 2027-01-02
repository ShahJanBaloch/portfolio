import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { api } from "./hooks/useApi";
import { Modal } from "./components/Modal";
const emptyForm = {
    title: "",
    issuer: "",
    issueDate: "",
    imageUrl: "",
    verificationUrl: "",
    description: "",
};
export const AdminCertificates = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCert, setEditingCert] = useState(null);
    const [formData, setFormData] = useState(emptyForm);
    useEffect(() => {
        loadCertificates();
    }, []);
    const loadCertificates = async () => {
        setLoading(true);
        const res = await api.get("/certificates");
        if (res.success && res.data) {
            setCertificates(res.data);
        }
        setLoading(false);
    };
    const openModal = (cert) => {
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
        }
        else {
            setEditingCert(null);
            setFormData(emptyForm);
        }
        setIsModalOpen(true);
    };
    const handleSubmit = async (event) => {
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
        }
        else {
            await api.post("/certificates", payload);
        }
        setIsModalOpen(false);
        loadCertificates();
    };
    const deleteCert = async (id) => {
        if (confirm("Delete this certificate?")) {
            await api.delete(`/certificates/${id}`);
            loadCertificates();
        }
    };
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading certificates..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", certificates.length, " certificates"] }), _jsx("button", { onClick: () => openModal(), className: "px-6 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity", children: "+ New Certificate" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: certificates.map((cert) => (_jsx("div", { className: "bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-colors", children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-white font-medium", children: cert.title }), _jsx("p", { className: "text-sm text-gray-500", children: cert.issuer }), _jsx("p", { className: "text-xs text-gray-600 mt-1", children: cert.issueDate })] }), _jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("button", { onClick: () => openModal(cert), className: "p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors", "aria-label": "Edit certificate", children: "\u270F\uFE0F" }), _jsx("button", { onClick: () => deleteCert(cert._id), className: "p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors", "aria-label": "Delete certificate", children: "\uD83D\uDDD1\uFE0F" })] })] }) }, cert._id))) }), certificates.length === 0 && (_jsx("div", { className: "text-center py-12 text-gray-500", children: "No certificates yet" })), _jsx(Modal, { isOpen: isModalOpen, onClose: () => setIsModalOpen(false), title: editingCert ? "Edit Certificate" : "New Certificate", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx("input", { type: "text", placeholder: "Certificate title", value: formData.title, onChange: (event) => setFormData((current) => ({ ...current, title: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", required: true }), _jsx("input", { type: "text", placeholder: "Issuer", value: formData.issuer, onChange: (event) => setFormData((current) => ({ ...current, issuer: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", required: true }), _jsx("input", { type: "month", value: formData.issueDate, onChange: (event) => setFormData((current) => ({ ...current, issueDate: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none", required: true }), _jsx("input", { type: "url", placeholder: "Image URL", value: formData.imageUrl, onChange: (event) => setFormData((current) => ({ ...current, imageUrl: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none" }), _jsx("input", { type: "url", placeholder: "Credential URL", value: formData.verificationUrl, onChange: (event) => setFormData((current) => ({ ...current, verificationUrl: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none" }), _jsx("textarea", { placeholder: "Description (optional)", value: formData.description, onChange: (event) => setFormData((current) => ({ ...current, description: event.target.value })), className: "w-full px-4 py-2 bg-[#0a0f1a] border border-gray-800 rounded-lg text-white focus:border-cyan-500 outline-none h-20 resize-none" }), _jsxs("div", { className: "flex gap-3 pt-2", children: [_jsx("button", { type: "button", onClick: () => setIsModalOpen(false), className: "flex-1 px-4 py-2 border border-gray-800 rounded-lg text-gray-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", className: "flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold", children: "Save" })] })] }) })] }));
};
export default AdminCertificates;
