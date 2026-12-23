import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
export const AdminMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        loadMessages();
    }, []);
    const loadMessages = async () => {
        setLoading(true);
        const res = await api.get("/messages");
        if (res.success && res.data) {
            setMessages(res.data);
        }
        setLoading(false);
    };
    if (loading) {
        return _jsx("div", { className: "text-gray-400", children: "Loading messages..." });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "text-gray-400", children: ["Total: ", messages.length, " messages"] }), _jsx("div", { className: "space-y-4", children: messages.map((msg) => (_jsxs("div", { className: "bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-cyan-500/30 transition-colors", children: [_jsxs("div", { className: "flex items-start justify-between mb-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-white font-medium", children: msg.subject }), _jsxs("p", { className: "text-sm text-gray-400", children: [msg.name, " \u2022 ", msg.email] })] }), _jsx("span", { className: "text-xs text-gray-600", children: msg.date })] }), _jsx("p", { className: "text-gray-300 text-sm", children: msg.message })] }, msg._id))) }), messages.length === 0 && (_jsx("div", { className: "text-center py-12 text-gray-500", children: "No messages yet" }))] }));
};
export default AdminMessages;
