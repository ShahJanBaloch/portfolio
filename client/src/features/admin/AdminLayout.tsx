import { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";

const SidebarLink = ({ to, label, icon, active }: { to: string; label: string; icon: string; active: boolean }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
      active
        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
        : "text-gray-400 hover:text-white hover:bg-gray-800/50"
    }`}
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{label}</span>
  </Link>
);

export const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const links = [
    { to: "/admin", label: "Dashboard", icon: "📊" },
    { to: "/admin/projects", label: "Projects", icon: "📁" },
    { to: "/admin/skills", label: "Skills", icon: "⚡" },
    { to: "/admin/certificates", label: "Certificates", icon: "🏆" },
    { to: "/admin/messages", label: "Messages", icon: "✉️" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1a] flex">
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-[#111827] border-r border-gray-800 transition-all duration-300 flex flex-col fixed h-full z-20`}
      >
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center text-white font-bold">
              S
            </div>
            {sidebarOpen && (
              <div>
                <h2 className="text-white font-semibold">Admin</h2>
                <p className="text-xs text-gray-500">Portfolio Dashboard</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {links.map((link) => (
            <SidebarLink
              key={link.to}
              to={link.to}
              label={sidebarOpen ? link.label : ""}
              icon={link.icon}
              active={location.pathname === link.to}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-2">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
          >
            <span className="text-xl">{sidebarOpen ? "◀" : "▶"}</span>
            {sidebarOpen && <span className="font-medium">Collapse</span>}
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      <main className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} transition-all duration-300`}>
        <header className="bg-[#111827] border-b border-gray-800 px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">
              {links.find((l) => l.to === location.pathname)?.label || "Dashboard"}
            </h1>
            <Link
              to="/"
              target="_blank"
              className="px-4 py-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
            >
              View Site →
            </Link>
          </div>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;