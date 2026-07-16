import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  Menu,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";

function Navbar({
  sidebarOpen,
  setSidebarOpen,
}) {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] =
    useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");

    navigate("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          className="p-2 rounded-lg hover:bg-slate-100 transition"
        >
          <Menu size={22} />
        </button>

        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-80 rounded-xl border border-slate-300 pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="p-2 rounded-lg hover:bg-slate-100 transition"
        >
          {darkMode ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition">
          <Bell size={20} />

          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="relative">
          <button
            onClick={() =>
              setProfileOpen(!profileOpen)
            }
            className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-100 transition"
          >
            <img
              src="https://ui-avatars.com/api/?name=User"
              alt="avatar"
              className="w-10 h-10 rounded-full"
            />

            <div className="hidden md:block text-left">
              <p className="font-semibold">
                User
              </p>

              <p className="text-xs text-slate-500">
                AI Developer
              </p>
            </div>

            <ChevronDown size={18} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50">
              <button
                onClick={() =>
                  navigate("/profile")
                }
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-100"
              >
                <User size={18} />
                Profile
              </button>

              <button
                onClick={() =>
                  navigate("/settings")
                }
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-100"
              >
                <Settings size={18} />
                Settings
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;