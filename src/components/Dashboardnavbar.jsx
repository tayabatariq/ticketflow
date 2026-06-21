import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Dashboardnavbr = ({ collapsed, setCollapsed, darkMode, setDarkMode }) => {
  const { user } = useAuth();

  const roleMeta = {
    superadmin: { label: "Super Admin", cls: "bg-purple-500/15 text-purple-400" },
    vendor:     { label: "Vendor",      cls: "bg-blue-500/15 text-blue-400" },
    customer:   { label: "Customer",    cls: "bg-emerald-500/15 text-emerald-400" },
    staff:      { label: "Staff",       cls: "bg-amber-500/15 text-amber-400" },
  };
  const role = roleMeta[user?.role] ?? { label: user?.role, cls: "bg-slate-500/15 text-slate-400" };

  return (
    <header className="h-14 shrink-0 flex items-center gap-3 px-4 bg-white dark:bg-[#0d1117] border-b border-gray-100 dark:border-white/[0.06] sticky top-0 z-10">

      {/* Hamburger / collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-white/[0.05] hover:text-gray-700 dark:hover:text-slate-200 transition-all"
        aria-label="Toggle sidebar"
      >
        <i className="ri-menu-line text-lg"></i>
      </button>

      {/* Breadcrumb */}
      <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 dark:text-slate-500">
        <i className="ri-home-4-line text-sm"></i>
        <span>/</span>
        <span className="text-gray-700 dark:text-slate-300 font-medium capitalize">
          {user?.role} Portal
        </span>
      </div>

      <div className="flex-1" />

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.07] rounded-lg px-3 py-1.5 w-52 group focus-within:border-indigo-400 dark:focus-within:border-indigo-500 transition-all">
        <i className="ri-search-line text-sm text-gray-400 dark:text-slate-500"></i>
        <input
          type="text"
          placeholder="Search tickets..."
          className="bg-transparent outline-none text-xs text-gray-700 dark:text-slate-300 placeholder-gray-400 dark:placeholder-slate-600 w-full"
        />
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-white/[0.05] hover:text-gray-700 dark:hover:text-slate-200 transition-all"
        aria-label="Toggle dark mode"
      >
        <i className={`text-base ${darkMode ? "ri-sun-line" : "ri-moon-line"}`}></i>
      </button>

      {/* Notifications */}
      <button className="relative w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-white/[0.05] hover:text-gray-700 dark:hover:text-slate-200 transition-all" aria-label="Notifications">
        <i className="ri-notification-3-line text-base"></i>
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
      </button>

      {/* Settings */}
      <Link
        to="/settings"
        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-white/[0.05] hover:text-gray-700 dark:hover:text-slate-200 transition-all"
        aria-label="Settings"
      >
        <i className="ri-settings-3-line text-base"></i>
      </Link>

      {/* Profile avatar */}
      <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-gray-100 dark:border-white/[0.06]">
        {user?.profileImage ? (
          <img
            src={user.profileImage}
            alt={user?.name}
            className="w-7 h-7 rounded-full object-cover border border-gray-200 dark:border-white/10"
          />
        ) : (
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${role.cls}`}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="hidden sm:block">
          <p className="text-xs font-medium text-gray-700 dark:text-slate-200 leading-tight">{user?.name}</p>
          <p className={`text-[10px] ${role.cls} rounded-sm px-1`}>{role.label}</p>
        </div>
        <i className="ri-arrow-down-s-line text-sm text-gray-400 dark:text-slate-500 hidden sm:block"></i>
      </Link>
    </header>
  );
};

export default Dashboardnavbr;
