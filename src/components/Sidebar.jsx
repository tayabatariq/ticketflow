import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import { getMe } from "../services/authService.js";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [staffInfo, setStaffInfo] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (user?.role === "staff") {
      getMe().then((res) => setStaffInfo(res.data.user));
    }
  }, [user]);

  // Close mobile sidebar whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll while mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    toast.success("Logout successful!");
    navigate("/login");
  };

  const adminLinks = [
    { path: "/admin/dashboard",  label: "Dashboard",     icon: "ri-dashboard-line" },
    { path: "/admin/vendors",    label: "All Vendors",   icon: "ri-store-2-line" },
    { path: "/admin/staff",      label: "All Staff",     icon: "ri-user-settings-line" },
    { path: "/admin/customers",  label: "All Customers", icon: "ri-group-line" },
    { path: "/tickets",          label: "All Tickets",   icon: "ri-ticket-2-line" },
    { path: "/admin/meetings",   label: "All Meetings",  icon: "ri-calendar-check-line" },
  ];

  const vendorLinks = [
    { path: "/vendor/dashboard", label: "Dashboard",    icon: "ri-dashboard-line" },
    { path: "/vendor/staff",     label: "Manage Staff", icon: "ri-user-settings-line" },
    { path: "/tickets",          label: "Tickets",      icon: "ri-ticket-2-line" },
    { path: "/vendor/meetings",  label: "Meetings",     icon: "ri-calendar-check-line" },
  ];

  const customerLinks = [
    { path: "/customer/dashboard", label: "Dashboard",         icon: "ri-dashboard-line" },
    { path: "/tickets",            label: "My Tickets",        icon: "ri-ticket-line" },
    { path: "/tickets/create",     label: "New Ticket",        icon: "ri-add-circle-line" },
    { path: "/meetings",               label: "Schedule Meetings", icon: "ri-calendar-check-line" },
  ];

  const staffLinks = [
    { path: "/staff/dashboard", label: "Dashboard",    icon: "ri-dashboard-line" },
    { path: "/staff/customers", label: "My Customers", icon: "ri-user-line" },
    { path: "/tickets",         label: "My Tickets",   icon: "ri-ticket-line" },
    { path: "/staff/meetings",  label: "Meetings",     icon: "ri-calendar-check-line" },
  ];

  const getLinks = () => {
    if (user?.role === "superadmin") return adminLinks;
    if (user?.role === "vendor")     return vendorLinks;
    if (user?.role === "customer")   return customerLinks;
    if (user?.role === "staff")      return staffLinks;
    return [];
  };

  const getRoleColor = () => {
    if (user?.role === "superadmin") return "bg-purple-600/20 text-purple-400 border border-purple-500/30";
    if (user?.role === "vendor")     return "bg-blue-600/20 text-blue-400 border border-blue-500/30";
    if (user?.role === "customer")   return "bg-green-600/20 text-green-400 border border-green-500/30";
    if (user?.role === "staff")      return "bg-orange-500/20 text-orange-400 border border-orange-500/30";
    return "bg-gray-600/20 text-gray-400 border border-gray-500/30";
  };

  return (
    <>
      {/* ── Mobile top bar — visible only below lg ── */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-slate-950 border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20 shrink-0">
            <i className="ri-flashlight-fill text-white text-base"></i>
          </div>
          <div className="min-w-0">
            <h1 className="text-white font-bold text-sm leading-tight truncate">TicketFlow</h1>
            <p className="text-slate-400 text-[10px] leading-tight">Support Dashboard</p>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"
        >
          <i className="ri-menu-line text-xl"></i>
        </button>
      </div>

      {/* ── Backdrop — mobile only, shows when sidebar open ── */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 z-40"
        />
      )}

      {/* ── Sidebar ──
          Mobile: fixed, slides in from left, hidden by default
          Desktop (lg+): static, always visible, original layout untouched
      */}
      <div
        className={`
          w-72 sm:w-64 h-screen bg-slate-950 border-r border-slate-800
          flex flex-col justify-between font-sans
          fixed top-0 left-0 z-50 pb-6
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:sticky lg:pb-11
        `}
      >
        <div className="flex flex-col min-h-0 overflow-y-auto">
          {/* Logo + mobile close button */}
          <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 shrink-0">
                <i className="ri-flashlight-fill text-white text-xl"></i>
              </div>
              <Link to="/" className="flex items-center gap-3 min-w-0">
                <div className="min-w-0">
                  <h1 className="text-white font-bold text-base sm:text-lg tracking-wide truncate">TicketFlow</h1>
                  <p className="text-slate-400 text-xs truncate">Support Dashboard</p>
                </div>
              </Link>
            </div>
            {/* Close button — mobile only */}
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="lg:hidden w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>

          {/* Profile */}
          <Link
            to="/profile"
            className={`flex items-center mt-2 mx-3 sm:mx-0 gap-3 px-3 sm:px-4 py-3 rounded-xl text-sm font-medium transition ${
              location.pathname === "/profile"
                ? "bg-indigo-600 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3 w-full min-w-0">
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-600 shrink-0"
                />
              ) : (
                <div className={`w-10 h-10 ${getRoleColor()} rounded-full flex items-center justify-center shrink-0`}>
                  <span className="text-white font-bold text-sm">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-white text-sm font-medium truncate">{user?.name}</p>
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full ${getRoleColor()} text-white mt-0.5`}>
                  {user?.role}
                </span>
              </div>
            </div>
          </Link>

          {/* Staff company info */}
          {user?.role === "staff" && staffInfo?.vendorId && (
            <div className="mx-3 sm:mx-4 mt-3 bg-gray-800 rounded-xl p-3">
              <p className="text-gray-400 text-xs mb-1">Company</p>
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold">
                    {staffInfo.vendorId?.companyName?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-white text-xs font-medium truncate">{staffInfo.vendorId?.companyName}</p>
                  <p className="text-gray-400 text-xs truncate">{staffInfo.vendorId?.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Nav links */}
          <nav className="p-3 sm:p-4 space-y-1">
            {getLinks().map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-3 sm:px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10"
                      : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                  }`}
                >
                  <i className={`${link.icon} text-lg shrink-0 ${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}></i>
                  <span className="truncate">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-900/20 shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all duration-200"
          >
            <i className="ri-logout-box-r-line text-lg shrink-0"></i>
            <span>Logout Account</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
