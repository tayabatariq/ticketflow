import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

// ─── paste your useAuth hook path here ───
// import { useAuth } from "../../context/AuthContext";

// Mock for standalone preview — remove when integrating
const useAuth = () => ({
  user: null, // Change to { name: "Alex", role: "customer" } to test logged-in state
  logout: () => {},
});

const NAV_LINKS = {
  superadmin: [
    { label: "Dashboard", to: "/admin/dashboard" },
    { label: "Vendors", to: "/admin/vendors" },
    { label: "All Tickets", to: "/admin/tickets" },
    { label: "Analytics", to: "/admin/analytics" },
  ],
  vendor: [
    { label: "Dashboard", to: "/vendor/dashboard" },
    { label: "Tickets", to: "/vendor/tickets" },
    { label: "Staff", to: "/vendor/staff" },
    { label: "Analytics", to: "/vendor/analytics" },
  ],
  staff: [
    { label: "My Tickets", to: "/ticket/list" },
    { label: "Chat", to: "/chat" },
  ],
  customer: [
    { label: "My Tickets", to: "/customer/tickets" },
    { label: "New Ticket", to: "/ticket/new" },
    { label: "Chat", to: "/chat" },
  ],
};

// ─── PUBLIC MARKETING LINKS (ADDED FOR REQUISITE) ───
const PUBLIC_LINKS = [
  { label: "Features", to: "/features" }, // Scrolls down on home or goes to section
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const ROLE_BADGE = {
  superadmin: { label: "Super Admin", color: "#7c3aed" },
  vendor: { label: "Vendor", color: "#0d9488" },
  staff: { label: "Staff", color: "#d97706" },
  customer: { label: "Customer", color: "#e11d48" },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const role = user?.role;
  const links = NAV_LINKS[role] || [];
  const badge = ROLE_BADGE[role];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .tf-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: #0f172a;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          font-family: 'DM Sans', 'Segoe UI', sans-serif;
        }
        .tf-nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .tf-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .tf-logo-icon {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 700;
          color: white;
          letter-spacing: -1px;
        }
        .tf-logo-text {
          font-size: 1.1rem;
          font-weight: 700;
          color: #f1f5f9;
          letter-spacing: -0.3px;
        }
        .tf-logo-text span { color: #818cf8; }
        
        /* Centered Dynamic Menu Allocation */
        .tf-center-menu {
          display: flex;
          align-items: center;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 0.25rem;
        }
        .tf-link {
          padding: 0.4rem 0.85rem;
          border-radius: 6px;
          font-size: 0.875rem;
          font-weight: 500;
          color: #94a3b8;
          text-decoration: none;
          transition: all 0.15s;
        }
        .tf-link:hover { color: #f1f5f9; background: rgba(255,255,255,0.06); }
        .tf-link.active { color: #818cf8; background: rgba(129,140,248,0.12); }
        
        .tf-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }
        .tf-badge {
          padding: 0.2rem 0.65rem;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.3px;
          text-transform: uppercase;
          color: white;
        }
        .tf-user-name {
          font-size: 0.875rem;
          color: #cbd5e1;
          font-weight: 500;
        }
        .tf-logout-btn {
          padding: 0.35rem 0.9rem;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.12);
          background: transparent;
          color: #94a3b8;
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
        }
        .tf-logout-btn:hover {
          border-color: #ef4444;
          color: #ef4444;
          background: rgba(239,68,68,0.06);
        }
        .tf-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
          background: none;
          border: none;
        }
        .tf-hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #94a3b8;
          border-radius: 2px;
          transition: all 0.2s;
        }
        .tf-mobile-menu {
          display: none;
          background: #0f172a;
          border-top: 1px solid rgba(255,255,255,0.07);
          padding: 0.75rem 1.5rem 1rem;
        }
        .tf-mobile-link {
          display: block;
          padding: 0.6rem 0;
          font-size: 0.9rem;
          font-weight: 500;
          color: #94a3b8;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .tf-mobile-link:last-child { border-bottom: none; }
        .tf-mobile-link:hover { color: #f1f5f9; }
        .tf-mobile-link.active { color: #818cf8; }

        @media (max-width: 768px) {
          .tf-center-menu { display: none; }
          .tf-hamburger { display: flex; }
          .tf-mobile-menu { display: ${menuOpen ? "block" : "none"}; }
          .tf-user-name { display: none; }
        }
      `}</style>

      <nav className="tf-nav">
        <div className="tf-nav-inner">
          {/* Logo */}
          <Link to={user ? `/${role}/dashboard` : "/"} className="tf-logo">
            <div className="tf-logo-icon">TF</div>
            <span className="tf-logo-text">Ticket<span>Flow</span></span>
          </Link>

          {/* Desktop Center Menu: Switches between dashboard navigation and public landing endpoints */}
          <ul className="tf-center-menu">
            {user ? (
              // If logged in: Show core structural dashboard anchors
              links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={`tf-link${location.pathname === l.to ? " active" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))
            ) : (
              // If logged out: Show professional landing pages marketing roadmap
              PUBLIC_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={`tf-link${location.pathname === l.to ? " active" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))
            )}
          </ul>

          {/* Right side authentication triggers */}
          <div className="tf-right">
            {user ? (
              <>
                {badge && (
                  <span
                    className="tf-badge"
                    style={{ background: badge.color + "22", color: badge.color, border: `1px solid ${badge.color}44` }}
                  >
                    {badge.label}
                  </span>
                )}
                <span className="tf-user-name">{user.name}</span>
                <button className="tf-logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="tf-link" style={{ color: "#94a3b8" }}>Login</Link>
                <Link
                  to="/register"
                  style={{
                    padding: "0.4rem 1rem",
                    borderRadius: "6px",
                    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                    color: "white",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "opacity 0.15s",
                  }}
                >
                  Get Started
                </Link>
              </>
            )}

            {/* Hamburger Toggle */}
            <button
              className="tf-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Mobile menu logic fallback implementation */}
        {menuOpen && (
          <div className="tf-mobile-menu">
            {user ? (
              <>
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`tf-mobile-link${location.pathname === l.to ? " active" : ""}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {l.label}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  style={{
                    marginTop: "0.75rem",
                    width: "100%",
                    padding: "0.6rem",
                    border: "1px solid rgba(239,68,68,0.3)",
                    borderRadius: "6px",
                    background: "transparent",
                    color: "#ef4444",
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: "0.875rem",
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {PUBLIC_LINKS.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`tf-mobile-link${location.pathname === l.to ? " active" : ""}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link to="/login" className="tf-mobile-link" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" className="tf-mobile-link" onClick={() => setMenuOpen(false)}>Register</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  );
}