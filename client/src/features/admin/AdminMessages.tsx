import { useState, useEffect } from "react";
import { api } from "./hooks/useApi";
import type { ContactMessage } from "shared";

export const AdminMessages = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    setLoading(true);
    const res = await api.get<ContactMessage[]>("/messages");
    if (res.success && res.data) {
      setMessages(res.data);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="text-gray-400">Loading messages...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="text-gray-400">Total: {messages.length} messages</div>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg._id} className="bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-cyan-500/30 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-white font-medium">{msg.subject}</p>
                <p className="text-sm text-gray-400">
                  {msg.name} • {msg.email}
                </p>
              </div>
              <span className="text-xs text-gray-600">{msg.date}</span>
            </div>
            <p className="text-gray-300 text-sm">{msg.message}</p>
          </div>
        ))}
      </div>

      {messages.length === 0 && (
        <div className="text-center py-12 text-gray-500">No messages yet</div>
      )}
    </div>
  );
};

export default AdminMessages;