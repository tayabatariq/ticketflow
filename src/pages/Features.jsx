import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";

// ─── DATA ────────────────────────────────────────────────────────────────────

const HERO = {
  tag: "Platform Features",
  title: "Built for real support teams.",
  accent: "Every feature. No fluff.",
  sub:
    "TicketFlow is a production-grade, multi-tenant support platform that gives vendors, staff, and customers exactly what they need — nothing more, nothing less.",
};

const CORE_FEATURES = [
  {
    icon: "ri-building-2-line",
    label: "Multi-Vendor Architecture",
    color: "#6366f1",
    summary:
      "Run unlimited companies on one platform. Every vendor is fully isolated — separate staff, separate tickets, separate analytics. Zero data bleed.",
    bullets: [
      "Tenant-scoped MongoDB queries by design",
      "Vendors can never access each other's data",
      "Super Admin oversees all from a single panel",
      "Instant vendor onboarding with approval flow",
    ],
  },
  {
    icon: "ri-ticket-2-line",
    label: "Smart Ticket Routing",
    color: "#0d9488",
    summary:
      "From submission to resolution — every ticket follows a clear lifecycle. Vendors assign, staff resolve, customers track in real time.",
    bullets: [
      "Status flow: Open → In Progress → Closed",
      "Vendor assigns tickets to specific staff members",
      "Priority tagging and category classification",
      "Full audit trail and status history per ticket",
    ],
  },
  {
    icon: "ri-chat-3-line",
    label: "Real-Time Live Chat",
    color: "#d97706",
    summary:
      "Powered by Socket.io — customers and staff communicate instantly inside each ticket. No polling, no refresh.",
    bullets: [
      "Bi-directional Socket.io rooms per ticket",
      "Typing indicators and read receipts",
      "Message history persisted in MongoDB",
      "Staff can handle multiple chats simultaneously",
    ],
  },
  {
    icon: "ri-mail-send-line",
    label: "Automated Email Workflows",
    color: "#e11d48",
    summary:
      "Nodemailer-powered transactional emails keep customers in the loop automatically — no manual follow-up required.",
    bullets: [
      "Welcome email on customer registration",
      "Email verification before account activation",
      "Instant notification on ticket resolution",
      "Vendor approval / rejection email to applicants",
    ],
  },
  {
    icon: "ri-bar-chart-grouped-line",
    label: "Analytics & Performance",
    color: "#7c3aed",
    summary:
      "Data-driven dashboards for every role. Super Admins see the whole platform. Vendors track their team. Staff see their own stats.",
    bullets: [
      "Ticket resolution rates per staff member",
      "Average response and resolution times",
      "Open vs closed ticket volume over time",
      "Vendor-level and platform-level views",
    ],
  },
  {
    icon: "ri-shield-user-line",
    label: "Role-Based Access Control",
    color: "#059669",
    summary:
      "JWT-based auth with four distinct roles. Every API route is guarded. Every UI view is scoped. Security by design.",
    bullets: [
      "JWT tokens with role claims, verified server-side",
      "Middleware guards on every Express route",
      "bcryptjs password hashing at rest",
      "Email verification on every new account",
    ],
  },
];

const TECH_STACK = [
  { icon: "ri-reactjs-line",      name: "React.js",    desc: "Component-driven UI",         color: "#38bdf8" },
  { icon: "ri-css3-line",         name: "Tailwind CSS", desc: "Utility-first styling",       color: "#818cf8" },
  { icon: "ri-nodejs-line",       name: "Node.js",     desc: "Non-blocking runtime",         color: "#4ade80" },
  { icon: "ri-server-2-line",     name: "Express.js",  desc: "REST API framework",           color: "#fb923c" },
  { icon: "ri-database-2-line",   name: "MongoDB",     desc: "Document store + Mongoose",    color: "#34d399" },
  { icon: "ri-lock-2-line",       name: "JWT Auth",    desc: "Stateless authentication",     color: "#f472b6" },
  { icon: "ri-flashlight-line",   name: "Socket.io",   desc: "Real-time bi-directional",     color: "#fbbf24" },
  { icon: "ri-mail-line",         name: "Nodemailer",  desc: "Transactional email service",  color: "#a78bfa" },
];

const ROLES_DETAIL = [
  {
    role: "Super Admin",
    icon: "ri-admin-line",
    color: "#6366f1",
    border: "rgba(99,102,241,0.25)",
    bg: "rgba(99,102,241,0.06)",
    perks: [
      { icon: "ri-check-line", text: "Approve or reject vendor registrations" },
      { icon: "ri-check-line", text: "Add, edit, delete vendors & staff directly" },
      { icon: "ri-check-line", text: "Monitor every ticket across all companies" },
      { icon: "ri-check-line", text: "Platform-wide analytics and KPIs" },
      { icon: "ri-check-line", text: "Full user management across all tenants" },
    ],
  },
  {
    role: "Vendor",
    icon: "ri-building-line",
    color: "#0d9488",
    border: "rgba(13,148,136,0.25)",
    bg: "rgba(13,148,136,0.06)",
    perks: [
      { icon: "ri-check-line", text: "Manage your own support staff team" },
      { icon: "ri-check-line", text: "Assign incoming tickets to staff members" },
      { icon: "ri-check-line", text: "Track staff resolution rates & performance" },
      { icon: "ri-check-line", text: "Company-scoped analytics dashboard" },
      { icon: "ri-check-line", text: "View all tickets within your organisation" },
    ],
  },
  {
    role: "Staff",
    icon: "ri-customer-service-2-line",
    color: "#d97706",
    border: "rgba(217,119,6,0.25)",
    bg: "rgba(217,119,6,0.06)",
    perks: [
      { icon: "ri-check-line", text: "View all tickets assigned to you" },
      { icon: "ri-check-line", text: "Update status: Open → In Progress → Closed" },
      { icon: "ri-check-line", text: "Live chat with customers per ticket" },
      { icon: "ri-check-line", text: "Add internal notes and resolution details" },
      { icon: "ri-check-line", text: "Handle multiple concurrent conversations" },
    ],
  },
  {
    role: "Customer",
    icon: "ri-user-smile-line",
    color: "#e11d48",
    border: "rgba(225,29,72,0.25)",
    bg: "rgba(225,29,72,0.06)",
    perks: [
      { icon: "ri-check-line", text: "Register and submit support tickets" },
      { icon: "ri-check-line", text: "Track ticket status in real time" },
      { icon: "ri-check-line", text: "Live chat directly with assigned staff" },
      { icon: "ri-check-line", text: "Email confirmation on resolution" },
      { icon: "ri-check-line", text: "Full ticket history in personal dashboard" },
    ],
  },
];

const SECURITY = [
  { icon: "ri-key-2-line",         color: "#818cf8", title: "JWT Authentication",      desc: "Stateless tokens signed server-side, verified on every protected route." },
  { icon: "ri-lock-password-line", color: "#34d399", title: "bcryptjs Password Hash",  desc: "Passwords are salted and hashed before storage. Never stored in plain text." },
  { icon: "ri-mail-check-line",    color: "#f472b6", title: "Email Verification",      desc: "Every new account must verify their email before gaining access." },
  { icon: "ri-shield-keyhole-line",color: "#fbbf24", title: "Tenant Data Isolation",   desc: "Mongoose queries are always scoped to the vendor ID. Cross-tenant access is impossible." },
  { icon: "ri-filter-3-line",      color: "#fb923c", title: "Route-Level Guards",      desc: "Express middleware checks role on every request. No role, no access." },
  { icon: "ri-eye-off-line",       color: "#a78bfa", title: "Minimal Data Exposure",   desc: "API responses return only the fields each role is authorised to see." },
];

const TICKET_FLOW_STEPS = [
  { step: "01", icon: "ri-add-circle-line",   color: "#6366f1", title: "Customer submits ticket",      desc: "Customer fills in title, category, priority and description. Ticket is created with status Open." },
  { step: "02", icon: "ri-user-add-line",     color: "#0d9488", title: "Vendor assigns to staff",      desc: "Vendor reviews the ticket and assigns it to the best available staff member." },
  { step: "03", icon: "ri-loader-4-line",     color: "#d97706", title: "Staff works the ticket",       desc: "Staff updates status to In Progress, chats with the customer, and adds resolution notes." },
  { step: "04", icon: "ri-checkbox-circle-line", color: "#059669", title: "Ticket closed + email sent", desc: "Staff marks as Closed. Customer receives an automated resolution email via Nodemailer." },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Features() {
  return (
   <>
   <Navbar/>
    <div className="min-h-screen bg-[#040d1e] text-slate-300 font-['DM_Sans',sans-serif] overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 overflow-hidden">
        {/* grid bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(129,140,248,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(129,140,248,0.04) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center,rgba(99,102,241,0.2) 0%,transparent 70%)" }} />

        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 text-indigo-400 text-xs font-semibold tracking-widest uppercase mb-6">
            <i className="ri-sparkling-2-line" /> {HERO.tag}
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-50 leading-tight tracking-tight mb-4"
              style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-2px" }}>
            {HERO.title}<br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              {HERO.accent}
            </span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">{HERO.sub}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/register"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:-translate-y-0.5 transition-transform">
              Get Started Free
            </Link>
            <Link to="/"
              className="px-6 py-3 rounded-lg border border-white/10 text-slate-300 font-medium text-sm hover:border-white/25 hover:text-white transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* ── TICKET LIFECYCLE ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">How it works</p>
          <h2 className="text-4xl font-extrabold text-slate-50 tracking-tight" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-1px" }}>
            Ticket lifecycle in 4 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TICKET_FLOW_STEPS.map((s, i) => (
            <div key={s.step} className="relative group">
              {/* connector line */}
              {i < TICKET_FLOW_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px z-10"
                  style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.4), transparent)" }} />
              )}
              <div className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] transition-colors h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: s.color + "20", border: `1px solid ${s.color}40` }}>
                    <i className={`${s.icon} text-lg`} style={{ color: s.color }} />
                  </div>
                  <span className="text-3xl font-black text-white/10" style={{ fontFamily: "'Syne',sans-serif" }}>{s.step}</span>
                </div>
                <h3 className="text-slate-100 font-semibold text-sm mb-2">{s.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CORE FEATURES (deep cards) ── */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-12">
          <p className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">Core Features</p>
          <h2 className="text-4xl font-extrabold text-slate-50 tracking-tight" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-1px" }}>
            Everything under the hood
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm leading-relaxed">
            Six production-grade feature pillars, each designed with real support teams in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_FEATURES.map((f) => (
            <div key={f.label}
              className="group p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300 flex flex-col">
              {/* icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                style={{ background: f.color + "18", border: `1px solid ${f.color}35` }}>
                <i className={`${f.icon} text-xl`} style={{ color: f.color }} />
              </div>

              <h3 className="text-slate-100 font-bold text-base mb-2">{f.label}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">{f.summary}</p>

              {/* bullets */}
              <ul className="mt-auto space-y-2">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-slate-400">
                    <i className="ri-checkbox-circle-line mt-0.5 flex-shrink-0" style={{ color: f.color }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── ROLES ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">Access Control</p>
          <h2 className="text-4xl font-extrabold text-slate-50 tracking-tight" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-1px" }}>
            Four roles. One platform.
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm leading-relaxed">
            Every user type gets a tailored experience — scoped data, scoped UI, scoped API.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROLES_DETAIL.map((r) => (
            <div key={r.role}
              className="p-6 rounded-2xl border flex flex-col transition-transform hover:-translate-y-1 duration-200"
              style={{ borderColor: r.border, background: r.bg }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: r.color + "22", border: `1px solid ${r.color}44` }}>
                <i className={`${r.icon} text-xl`} style={{ color: r.color }} />
              </div>
              <h3 className="text-slate-100 font-bold text-sm mb-4 tracking-wide uppercase" style={{ color: r.color }}>{r.role}</h3>
              <ul className="space-y-2.5">
                {r.perks.map((p) => (
                  <li key={p.text} className="flex items-start gap-2 text-xs text-slate-400">
                    <i className="ri-check-line mt-0.5 flex-shrink-0" style={{ color: r.color }} />
                    {p.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECURITY ── */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-12">
          <p className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">Security</p>
          <h2 className="text-4xl font-extrabold text-slate-50 tracking-tight" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-1px" }}>
            Security is not an afterthought.
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm leading-relaxed">
            Every layer — from database queries to HTTP routes to password storage — is secured by design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SECURITY.map((s) => (
            <div key={s.title}
              className="flex gap-4 p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: s.color + "18", border: `1px solid ${s.color}35` }}>
                <i className={`${s.icon} text-lg`} style={{ color: s.color }} />
              </div>
              <div>
                <h4 className="text-slate-100 font-semibold text-sm mb-1">{s.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-10">
          <p className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">Tech Stack</p>
          <h2 className="text-4xl font-extrabold text-slate-50 tracking-tight" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-1px" }}>
            Built with modern tools.
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TECH_STACK.map((t) => (
            <div key={t.name}
              className="flex items-center gap-3 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: t.color + "18" }}>
                <i className={`${t.icon} text-lg`} style={{ color: t.color }} />
              </div>
              <div>
                <p className="text-slate-100 text-sm font-semibold leading-none">{t.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative rounded-3xl overflow-hidden border border-indigo-500/20 text-center px-8 py-16"
          style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.12),rgba(139,92,246,0.08))" }}>
          {/* glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
            style={{ background: "radial-gradient(ellipse,rgba(99,102,241,0.25) 0%,transparent 70%)" }} />

          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-50 mb-4 tracking-tight"
              style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-1.5px" }}>
              Ready to ship your<br />support platform?
            </h2>
            <p className="text-slate-400 text-base mb-8 max-w-md mx-auto">
              TicketFlow is fully open source. Clone it, customise it, and deploy it to your own infrastructure.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/register"
                className="px-7 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:-translate-y-0.5 transition-transform">
                Create Your Account
              </Link>
              <Link to="/login"
                className="px-7 py-3 rounded-lg border border-white/10 text-slate-300 font-medium text-sm hover:border-white/25 hover:text-white transition-colors">
                Sign In →
              </Link>
            </div>
          </div>
        </div>
      </section>
<Footer/>
    </div></>
  );
}
