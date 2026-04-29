import { Link, useLocation } from "react-router-dom";
import { Home, BoxesIcon } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/items", label: "Items", icon: BoxesIcon },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-linear-to-b from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <h2 className="text-lg font-bold tracking-wide">Dashboard</h2>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${
                    active
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                  }
                `}
              >
                <Icon size={20} className="shrink-0" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="px-4 py-3 rounded-lg bg-slate-700/30 text-xs text-slate-400">
          <p className="font-semibold text-slate-300 mb-1">v1.0.0</p>
          <p>Dashboard Frontend</p>
        </div>
      </div>
    </aside>
  );
}