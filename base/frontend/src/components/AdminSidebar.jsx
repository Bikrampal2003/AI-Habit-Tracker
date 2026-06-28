import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ListChecks,
  BarChart3,
  ClipboardList,
  User,
  Shield,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const nav = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/admin/users",
    label: "Users",
    icon: Users,
  },
  {
    to: "/admin/habits",
    label: "Habits",
    icon: ListChecks,
  },
  {
    to: "/admin/analytics",
    label: "Analytics",
    icon: BarChart3,
  },
  {
    to: "/admin/activity-logs",
    label: "Activity Logs",
    icon: ClipboardList,
  },
  {
    to: "/admin/profile",
    label: "Profile",
    icon: User,
  },
];

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();

  return (
    <aside className="hidden md:flex md:flex-col w-64 fixed inset-y-0 left-0 z-30 glass border-r">
      <div className="px-6 py-5 border-b divider">
        <div className="flex items-center gap-3">
          <Shield className="text-brand-500" size={22} />

          <div>
            <div className="font-semibold">
              Admin Panel
            </div>

            <div className="text-xs text-muted">
              AI Habit Tracker
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-gradient-to-r from-brand-500/15 to-brand-500/5 text-brand-700 dark:text-brand-300 ring-1 ring-brand-500/20"
                  : "text-soft hover:bg-[var(--surface-hover)]"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t divider space-y-1">
        <button
          onClick={toggle}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-soft hover:bg-[var(--surface-hover)] transition"
        >
          {theme === "dark" ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}

          {theme === "dark"
            ? "Light Mode"
            : "Dark Mode"}
        </button>

        <NavLink
          to="/admin/profile"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-soft hover:bg-[var(--surface-hover)] transition"
        >
          <User size={18} />
          Profile
        </NavLink>

        <div className="px-2 py-2 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-semibold">
  {user?.avatar ? (
    <img
      src={`http://127.0.0.1:8000/storage/${user.avatar}`}
      alt="avatar"
      className="w-full h-full object-cover"
    />
  ) : (
    user?.name?.charAt(0)?.toUpperCase() || "A"
  )}
</div>

          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">
              {user?.name}
            </div>

            <div className="text-xs text-faint truncate">
              Administrator
            </div>
          </div>

          <button
            onClick={logout}
            title="Logout"
            className="p-2 rounded-lg text-soft hover:bg-[var(--surface-hover)]"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}