import { Bell, Settings } from "lucide-react";

export default function Navbar() {
   
  return (
    <nav className="bg-linear-to-r from-slate-50 via-blue-50 to-slate-50 border-b border-slate-200/50 shadow-sm">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-slate-900 tracking-wide">Admin Panel</h1>
          <span className="px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">
            v1.0.0
          </span>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          

          {/* Icons */}
          <button className="relative p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <button className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200">
            <Settings size={20} />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900">Admin User</p>
              <p className="text-xs text-slate-500">Online</p>
            </div>
            <button className="w-10 h-10 rounded-lg bg-linear-to-b from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all">
              A
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}