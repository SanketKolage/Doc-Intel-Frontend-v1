import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Brain,
  BookOpen,
  GraduationCap,
  ClipboardList,
  User,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    title: "AI Chat",
    icon: MessageSquare,
    path: "/chat",
  },
  {
    title: "Documents",
    icon: FileText,
    path: "/documents",
  },
  {
    title: "Resume AI",
    icon: Brain,
    path: "/resume",
  },
  {
    title: "Quiz",
    icon: ClipboardList,
    path: "/quiz",
  },
  {
    title: "Flashcards",
    icon: BookOpen,
    path: "/flashcards",
  },
  {
    title: "Interview",
    icon: GraduationCap,
    path: "/interview",
  },
  {
    title: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function Sidebar({
  isOpen,
  setIsOpen,
}) {
  return (
    <aside
      className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${
        isOpen ? "w-72" : "w-20"
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
        {isOpen && (
          <h1 className="text-xl font-bold">
            StudyMind AI
          </h1>
        )}

        <button
          onClick={() =>
            setIsOpen(!isOpen)
          }
          className="p-2 rounded-lg hover:bg-slate-800 transition"
        >
          {isOpen ? (
            <PanelLeftClose size={20} />
          ) : (
            <PanelLeftOpen size={20} />
          )}
        </button>
      </div>

      <nav className="flex-1 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `mx-3 mb-2 flex items-center rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600"
                    : "hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />

              {isOpen && (
                <span className="ml-4">
                  {item.title}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <button
          className="flex items-center w-full rounded-xl px-4 py-3 hover:bg-red-600 transition"
        >
          <LogOut size={20} />

          {isOpen && (
            <span className="ml-4">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;