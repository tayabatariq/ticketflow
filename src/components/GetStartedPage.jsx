// GetStartedPage.jsx — Full Get Started page for TicketFlow
// Includes: Role selector, Signup form, Onboarding steps, Pricing plans
// Self-contained — no external CSS file needed
// Usage: <Route path="/get-started" element={<GetStartedPage />} />

import { useState } from "react";

// ── DATA ──────────────────────────────────────────────────
const onboardingSteps = {
  vendor: [
    { num: "01", icon: "🏢", title: "Register Your Company", desc: "Fill in your company name, email, and create a password to get started." },
    { num: "02", icon: "✅", title: "Wait for Admin Approval", desc: "Super Admin reviews your application. You'll get an email once approved." },
    { num: "03", icon: "👥", title: "Add Your Support Staff", desc: "Invite team members, assign roles and set up your support department." },
    { num: "04", icon: "📊", title: "Manage Tickets & Analytics", desc: "Start receiving customer tickets and track performance on your dashboard." },
  ],
  customer: [
    { num: "01", icon: "📝", title: "Create Your Account", desc: "Sign up with your email and verify your account instantly." },
    { num: "02", icon: "🎫", title: "Submit a Support Ticket", desc: "Describe your issue, choose a category and submit to the right vendor." },
    { num: "03", icon: "💬", title: "Chat with Support Staff", desc: "Get real-time responses via live chat directly inside your ticket." },
    { num: "04", icon: "✔️", title: "Track & Get Resolved", desc: "Follow your ticket status and receive an email when it's resolved." },
  ],
};

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "Perfect for small teams just getting started.",
    features: ["1 Vendor account", "Up to 3 Staff members", "50 tickets/month", "Basic email notifications", "Standard dashboard"],
    cta: "Get Started Free",
    highlight: false,
    tag: null,
  },
  {
    name: "Growth",
    price: "$29",
    period: "/mo",
    desc: "For growing companies with active support teams.",
    features: ["5 Vendor accounts", "Up to 20 Staff members", "Unlimited tickets", "Real-time chat (Socket.io)", "Advanced analytics", "Priority email support"],
    cta: "Start Free Trial",
    highlight: true,
    tag: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations needing full control.",
    features: ["Unlimited vendors", "Unlimited staff", "Unlimited tickets", "Custom integrations", "Dedicated account manager", "SLA & uptime guarantee"],
    cta: "Contact Sales",
    highlight: false,
    tag: null,
  },
];

const vendorFeatures = [
  { icon: "📊", text: "Company-wide analytics dashboard" },
  { icon: "👥", text: "Manage unlimited staff members" },
  { icon: "🎫", text: "Full ticket lifecycle control" },
  { icon: "🔒", text: "Complete data isolation from other vendors" },
];

const customerFeatures = [
  { icon: "💬", text: "Real-time chat with support staff" },
  { icon: "📧", text: "Auto email on ticket resolution" },
  { icon: "📍", text: "Track ticket status live" },
  { icon: "🚀", text: "Fast, easy registration" },
];

// ── STYLES ────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; }

  .gs-page {
    background: #07091a;
    min-height: 100vh;
    font-family: 'DM Sans', sans-serif;
    color: #f0f4ff;
    overflow-x: hidden;
  }

  /* ── HERO ── */
  .gs-hero {
    position: relative;
    text-align: center;
    padding: 100px 24px 70px;
    overflow: hidden;
  }
  .gs-hero-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(99,120,255,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,120,255,0.06) 1px, transparent 1px);
    background-size: 44px 44px;
    pointer-events: none;
  }
  .gs-hero-glow {
    position: absolute;
    top: -80px; left: 50%; transform: translateX(-50%);
    width: 600px; height: 400px;
    background: radial-gradient(ellipse, rgba(99,120,255,0.18) 0%, transparent 65%);
    pointer-events: none;
  }
  .gs-hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(99,120,255,0.1);
    border: 1px solid rgba(99,120,255,0.28);
    border-radius: 30px; padding: 5px 16px;
    font-size: 11px; color: #8ba3ff; font-weight: 500;
    letter-spacing: 0.08em; text-transform: uppercase;
    margin-bottom: 24px; position: relative; z-index: 1;
  }
  .gs-badge-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #6378ff; animation: gsPulse 2s infinite;
  }
  @keyframes gsPulse {
    0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.5)}
  }
  .gs-hero-title {
    font-family: 'Syne', sans-serif;
    font-weight: 800; font-size: clamp(32px, 5vw, 56px);
    line-height: 1.1; letter-spacing: -0.03em;
    color: #f0f4ff; margin: 0 0 18px;
    position: relative; z-index: 1;
  }
  .gs-hero-title span {
    background: linear-gradient(90deg, #7b93ff 0%, #c77dff 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .gs-hero-sub {
    font-size: 16px; color: rgba(180,195,255,0.55);
    max-width: 520px; margin: 0 auto 50px;
    line-height: 1.7; position: relative; z-index: 1;
  }

  /* ── ROLE TOGGLE ── */
  .gs-toggle-wrap {
    display: inline-flex;
    background: rgba(99,120,255,0.08);
    border: 1px solid rgba(99,120,255,0.2);
    border-radius: 40px; padding: 5px;
    position: relative; z-index: 1; margin-bottom: 0;
  }
  .gs-toggle-btn {
    padding: 10px 30px; border-radius: 30px; border: none;
    background: transparent; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
    color: rgba(180,195,255,0.5);
    transition: all 0.3s ease;
  }
  .gs-toggle-btn.active {
    background: linear-gradient(135deg, #4a5fff, #7b4fcf);
    color: #fff;
    box-shadow: 0 4px 20px rgba(74,95,255,0.4);
  }

  /* ── MAIN GRID ── */
  .gs-main {
    max-width: 1100px; margin: 0 auto;
    padding: 60px 24px 80px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: start;
  }

  /* ── LEFT: 3D panel + features ── */
  .gs-left {}

  .gs-3d-panel {
    background: #0c1030;
    border: 1px solid rgba(99,120,255,0.18);
    border-radius: 20px;
    padding: 36px 32px 0;
    position: relative;
    overflow: hidden;
    margin-bottom: 24px;
    min-height: 300px;
  }
  .gs-3d-panel-bg {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(99,120,255,0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,120,255,0.05) 1px, transparent 1px);
    background-size: 32px 32px; pointer-events: none;
  }
  .gs-panel-label {
    font-size: 10px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; color: rgba(140,160,255,0.6);
    margin: 0 0 10px; position: relative; z-index: 2;
  }
  .gs-panel-title {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: 22px; color: #e8eeff; margin: 0 0 6px;
    letter-spacing: -0.02em; position: relative; z-index: 2;
  }
  .gs-panel-sub {
    font-size: 12.5px; color: rgba(160,180,255,0.45);
    line-height: 1.6; margin: 0; position: relative; z-index: 2;
  }
  .gs-3d-boxes {
    display: flex; align-items: flex-end;
    justify-content: center; gap: 10px;
    padding: 24px 0 0;
    height: 170px; perspective: 800px;
    position: relative; z-index: 2;
  }
  .gs-box-wrap { display: flex; flex-direction: column; align-items: center; }
  .gs-box {
    width: 52px; border-radius: 8px;
    background: linear-gradient(160deg,#1e2d8a 0%,#0d1a5c 60%,#060d36 100%);
    border: 1px solid rgba(99,120,255,0.3);
    position: relative; cursor: pointer;
    transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s, border-color 0.4s;
    transform-style: preserve-3d;
  }
  .gs-box::after {
    content:''; position:absolute; top:0; left:0; right:0; height:5px;
    background: linear-gradient(90deg,rgba(140,160,255,0.45),rgba(99,120,255,0.1));
    border-radius: 8px 8px 0 0;
  }
  .gs-box-base {
    width: 52px; height: 8px; border-radius: 50%;
    background: radial-gradient(ellipse,rgba(99,120,255,0.35) 0%,transparent 70%);
    margin-top: 3px; transition: opacity 0.4s; opacity: 0.5;
  }
  .gs-box-wrap:hover .gs-box-base { opacity: 1; }

  /* Features list */
  .gs-features-card {
    background: #0c1030;
    border: 1px solid rgba(99,120,255,0.15);
    border-radius: 16px; padding: 24px 26px;
  }
  .gs-features-title {
    font-family: 'Syne', sans-serif; font-weight: 700;
    font-size: 14px; color: #c8d4ff; margin: 0 0 16px;
  }
  .gs-feat-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0; border-bottom: 1px solid rgba(99,120,255,0.1);
  }
  .gs-feat-item:last-child { border-bottom: none; padding-bottom: 0; }
  .gs-feat-ico {
    width: 32px; height: 32px; border-radius: 8px;
    background: rgba(99,120,255,0.12);
    display: flex; align-items: center; justify-content: center;
    font-size: 15px; flex-shrink: 0;
  }
  .gs-feat-text {
    font-size: 13px; color: rgba(180,200,255,0.65); line-height: 1.4;
  }

  /* ── RIGHT: signup form ── */
  .gs-right {}

  .gs-form-card {
    background: #0f1235;
    border: 1px solid rgba(99,120,255,0.2);
    border-radius: 20px; padding: 36px 32px;
    position: relative; overflow: hidden;
  }
  .gs-form-card::before {
    content: '';
    position: absolute; top: -60px; right: -60px;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(99,120,255,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .gs-form-heading {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: 22px; color: #f0f4ff; margin: 0 0 6px;
    letter-spacing: -0.02em;
  }
  .gs-form-sub {
    font-size: 13px; color: rgba(180,195,255,0.45); margin: 0 0 28px;
  }
  .gs-form-row { margin-bottom: 16px; }
  .gs-form-row.two-col {
    display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  }
  .gs-label {
    display: block; font-size: 11.5px; font-weight: 500;
    color: rgba(160,180,255,0.6); margin-bottom: 6px;
    letter-spacing: 0.03em;
  }
  .gs-input {
    width: 100%; background: rgba(99,120,255,0.07);
    border: 1px solid rgba(99,120,255,0.22);
    border-radius: 10px; padding: 11px 14px;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    color: #e8eeff; outline: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .gs-input::placeholder { color: rgba(140,160,255,0.35); }
  .gs-input:focus {
    border-color: rgba(99,120,255,0.6);
    background: rgba(99,120,255,0.12);
  }
  .gs-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0; color: rgba(140,160,255,0.35); font-size: 12px;
  }
  .gs-divider::before, .gs-divider::after {
    content: ''; flex: 1;
    height: 1px; background: rgba(99,120,255,0.15);
  }
  .gs-submit {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, #4a5fff 0%, #8b5cf6 100%);
    border: none; border-radius: 12px;
    font-family: 'Syne', sans-serif; font-weight: 700;
    font-size: 15px; color: #fff; cursor: pointer;
    transition: opacity 0.2s, transform 0.2s;
    letter-spacing: 0.01em; margin-top: 4px;
  }
  .gs-submit:hover { opacity: 0.88; transform: translateY(-1px); }
  .gs-login-link {
    text-align: center; margin-top: 18px;
    font-size: 13px; color: rgba(160,180,255,0.45);
  }
  .gs-login-link a { color: #7b93ff; text-decoration: none; font-weight: 500; }
  .gs-login-link a:hover { text-decoration: underline; }

  /* ── ONBOARDING STEPS ── */
  .gs-steps-section {
    max-width: 1100px; margin: 0 auto;
    padding: 0 24px 80px;
  }
  .gs-section-label {
    font-size: 11px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; color: rgba(140,160,255,0.55);
    text-align: center; margin-bottom: 12px;
  }
  .gs-section-title {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: clamp(22px, 3vw, 32px); color: #f0f4ff;
    text-align: center; margin: 0 0 50px;
    letter-spacing: -0.025em;
  }
  .gs-section-title span {
    background: linear-gradient(90deg,#7b93ff,#c77dff);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text;
  }
  .gs-steps-grid {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 16px; position: relative;
  }
  .gs-steps-grid::before {
    content: ''; position: absolute;
    top: 28px; left: 10%; right: 10%; height: 1px;
    background: linear-gradient(90deg,transparent,rgba(99,120,255,0.3),transparent);
    pointer-events: none;
  }
  .gs-step-card {
    background: #0c1030;
    border: 1px solid rgba(99,120,255,0.15);
    border-radius: 16px; padding: 24px 20px;
    position: relative; text-align: center;
    transition: border-color 0.3s, transform 0.3s;
  }
  .gs-step-card:hover {
    border-color: rgba(99,120,255,0.45);
    transform: translateY(-4px);
  }
  .gs-step-num-badge {
    display: inline-flex; align-items: center; justify-content: center;
    width: 38px; height: 38px; border-radius: 50%;
    background: linear-gradient(135deg,#4a5fff,#7b4fcf);
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: 13px; color: #fff; margin: 0 auto 14px;
    box-shadow: 0 4px 16px rgba(74,95,255,0.4);
  }
  .gs-step-icon { font-size: 22px; margin-bottom: 10px; }
  .gs-step-title {
    font-family: 'Syne', sans-serif; font-weight: 700;
    font-size: 13.5px; color: #c8d4ff; margin: 0 0 8px;
  }
  .gs-step-desc {
    font-size: 12px; color: rgba(160,180,255,0.45);
    line-height: 1.55; margin: 0;
  }

  /* ── PRICING ── */
  .gs-pricing-section {
    max-width: 1100px; margin: 0 auto;
    padding: 0 24px 100px;
  }
  .gs-pricing-grid {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 20px; align-items: start;
  }
  .gs-plan {
    background: #0c1030;
    border: 1px solid rgba(99,120,255,0.15);
    border-radius: 20px; padding: 32px 28px;
    position: relative; transition: transform 0.3s, border-color 0.3s;
  }
  .gs-plan:hover { transform: translateY(-6px); }
  .gs-plan.highlight {
    border-color: rgba(120,100,255,0.5);
    background: linear-gradient(160deg, #111640 0%, #0c1030 100%);
    box-shadow: 0 0 40px rgba(99,120,255,0.15);
  }
  .gs-plan-tag {
    position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
    background: linear-gradient(135deg,#4a5fff,#8b5cf6);
    color: #fff; font-size: 10.5px; font-weight: 700;
    padding: 4px 14px; border-radius: 20px; white-space: nowrap;
    letter-spacing: 0.05em; text-transform: uppercase;
  }
  .gs-plan-name {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: 16px; color: #c8d4ff; margin: 0 0 6px;
  }
  .gs-plan-desc {
    font-size: 12px; color: rgba(160,180,255,0.45); margin: 0 0 20px;
    line-height: 1.5;
  }
  .gs-plan-price {
    display: flex; align-items: baseline; gap: 3px;
    margin-bottom: 24px;
  }
  .gs-price-num {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: 38px; color: #f0f4ff; letter-spacing: -0.04em;
  }
  .gs-price-per {
    font-size: 13px; color: rgba(160,180,255,0.45);
  }
  .gs-plan-features { list-style: none; padding: 0; margin: 0 0 26px; }
  .gs-plan-features li {
    display: flex; align-items: flex-start; gap: 9px;
    font-size: 12.5px; color: rgba(180,200,255,0.6);
    padding: 7px 0; border-bottom: 1px solid rgba(99,120,255,0.08);
    line-height: 1.4;
  }
  .gs-plan-features li:last-child { border-bottom: none; }
  .gs-check { color: #6378ff; font-size: 14px; flex-shrink: 0; margin-top: 1px; }
  .gs-plan-btn {
    width: 100%; padding: 12px;
    background: rgba(99,120,255,0.12);
    border: 1px solid rgba(99,120,255,0.3);
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif; font-size: 13.5px; font-weight: 500;
    color: #8ba3ff; cursor: pointer;
    transition: all 0.2s;
  }
  .gs-plan-btn:hover { background: rgba(99,120,255,0.22); color: #c8d4ff; }
  .gs-plan.highlight .gs-plan-btn {
    background: linear-gradient(135deg,#4a5fff,#8b5cf6);
    border-color: transparent; color: #fff;
  }
  .gs-plan.highlight .gs-plan-btn:hover { opacity: 0.88; }

  @media(max-width:768px){
    .gs-main{grid-template-columns:1fr}
    .gs-steps-grid{grid-template-columns:1fr 1fr}
    .gs-pricing-grid{grid-template-columns:1fr}
    .gs-form-row.two-col{grid-template-columns:1fr}
    .gs-steps-grid::before{display:none}
  }
`;

// ── BOX HEIGHTS for 3D panel ──
const boxHeights = [65, 110, 155, 95, 130, 80];

// ── BOX COMPONENT ──
function AnimBox({ height }) {
  const handleMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    const rX = (y / (r.height / 2)) * -14;
    const rY = (x / (r.width / 2)) * 14;
    el.style.transform = `rotateX(${rX}deg) rotateY(${rY}deg) translateY(-16px) scale(1.07)`;
    el.style.boxShadow = "0 24px 50px rgba(60,80,255,0.5)";
    el.style.borderColor = "rgba(160,190,255,0.7)";
  };
  const handleLeave = (e) => {
    const el = e.currentTarget;
    el.style.transform = "rotateX(0) rotateY(0) translateY(0) scale(1)";
    el.style.boxShadow = "none";
    el.style.borderColor = "rgba(99,120,255,0.3)";
  };
  return (
    <div className="gs-box-wrap">
      <div
        className="gs-box"
        style={{ height }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      />
      <div className="gs-box-base" />
    </div>
  );
}

// ── MAIN PAGE ──
export default function GetStartedPage() {
  const [role, setRole] = useState("vendor");
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "",
    company: "", password: "", confirm: "",
  });

  const handleInput = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const features = role === "vendor" ? vendorFeatures : customerFeatures;
  const steps = onboardingSteps[role];
  const panelTitle = role === "vendor" ? "Power your support team" : "Get help, faster";
  const panelSub = role === "vendor"
    ? "Manage all your customer tickets, staff, and analytics from one place."
    : "Submit tickets, chat live, and track resolutions in real time.";

  return (
    <>
      <style>{styles}</style>
      <div className="gs-page">

        {/* ── HERO ── */}
        <div className="gs-hero">
          <div className="gs-hero-bg" />
          <div className="gs-hero-glow" />
          <div className="gs-hero-badge">
            <span className="gs-badge-dot" />
            Join TicketFlow Today
          </div>
          <h1 className="gs-hero-title">
            Get started in<br /><span>minutes, not days.</span>
          </h1>
          <p className="gs-hero-sub">
            Whether you're a company managing support or a customer needing help —
            TicketFlow has you covered.
          </p>

          {/* Role toggle */}
          <div className="gs-toggle-wrap">
            <button
              className={`gs-toggle-btn ${role === "vendor" ? "active" : ""}`}
              onClick={() => setRole("vendor")}
            >
              🏢 I'm a Company
            </button>
            <button
              className={`gs-toggle-btn ${role === "customer" ? "active" : ""}`}
              onClick={() => setRole("customer")}
            >
              👤 I'm a Customer
            </button>
          </div>
        </div>

        {/* ── MAIN GRID: 3D panel + form ── */}
        <div className="gs-main">

          {/* LEFT */}
          <div className="gs-left">
            <div className="gs-3d-panel">
              <div className="gs-3d-panel-bg" />
              <p className="gs-panel-label">
                {role === "vendor" ? "For Companies" : "For Customers"}
              </p>
              <h2 className="gs-panel-title">{panelTitle}</h2>
              <p className="gs-panel-sub">{panelSub}</p>
              <div className="gs-3d-boxes">
                {boxHeights.map((h, i) => <AnimBox key={i} height={h} />)}
              </div>
            </div>

            <div className="gs-features-card">
              <p className="gs-features-title">
                {role === "vendor" ? "What you get as a Vendor" : "What you get as a Customer"}
              </p>
              {features.map((f, i) => (
                <div key={i} className="gs-feat-item">
                  <div className="gs-feat-ico">{f.icon}</div>
                  <span className="gs-feat-text">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: form */}
          <div className="gs-right">
            <div className="gs-form-card">
              <h2 className="gs-form-heading">
                {role === "vendor" ? "Register Your Company" : "Create Your Account"}
              </h2>
              <p className="gs-form-sub">
                {role === "vendor"
                  ? "Fill in your details. Our team will review and approve within 24 hours."
                  : "Sign up free. No credit card required."}
              </p>

              <div className="gs-form-row two-col">
                <div>
                  <label className="gs-label">First Name</label>
                  <input className="gs-input" name="firstName" placeholder="Sara"
                    value={formData.firstName} onChange={handleInput} />
                </div>
                <div>
                  <label className="gs-label">Last Name</label>
                  <input className="gs-input" name="lastName" placeholder="Ahmed"
                    value={formData.lastName} onChange={handleInput} />
                </div>
              </div>

              {role === "vendor" && (
                <div className="gs-form-row">
                  <label className="gs-label">Company Name</label>
                  <input className="gs-input" name="company" placeholder="Acme Corp"
                    value={formData.company} onChange={handleInput} />
                </div>
              )}

              <div className="gs-form-row">
                <label className="gs-label">Email Address</label>
                <input className="gs-input" type="email" name="email"
                  placeholder="sara@company.com"
                  value={formData.email} onChange={handleInput} />
              </div>

              <div className="gs-form-row two-col">
                <div>
                  <label className="gs-label">Password</label>
                  <input className="gs-input" type="password" name="password"
                    placeholder="••••••••"
                    value={formData.password} onChange={handleInput} />
                </div>
                <div>
                  <label className="gs-label">Confirm Password</label>
                  <input className="gs-input" type="password" name="confirm"
                    placeholder="••••••••"
                    value={formData.confirm} onChange={handleInput} />
                </div>
              </div>

              <div className="gs-divider">or continue with</div>

              <button className="gs-submit">
                {role === "vendor" ? "Register Company →" : "Create Free Account →"}
              </button>

              <p className="gs-login-link">
                Already have an account? <a href="/login">Sign in</a>
              </p>
            </div>
          </div>
        </div>

        {/* ── ONBOARDING STEPS ── */}
        <div className="gs-steps-section">
          <p className="gs-section-label">
            {role === "vendor" ? "Vendor Onboarding" : "Customer Journey"}
          </p>
          <h2 className="gs-section-title">
            Up and running in <span>4 simple steps.</span>
          </h2>
          <div className="gs-steps-grid">
            {steps.map((s) => (
              <div key={s.num} className="gs-step-card">
                <div className="gs-step-num-badge">{s.num}</div>
                <div className="gs-step-icon">{s.icon}</div>
                <p className="gs-step-title">{s.title}</p>
                <p className="gs-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── PRICING ── */}
        <div className="gs-pricing-section">
          <p className="gs-section-label">Pricing Plans</p>
          <h2 className="gs-section-title">
            Simple, <span>transparent pricing.</span>
          </h2>
          <div className="gs-pricing-grid">
            {pricingPlans.map((p) => (
              <div key={p.name} className={`gs-plan${p.highlight ? " highlight" : ""}`}>
                {p.tag && <div className="gs-plan-tag">{p.tag}</div>}
                <p className="gs-plan-name">{p.name}</p>
                <p className="gs-plan-desc">{p.desc}</p>
                <div className="gs-plan-price">
                  <span className="gs-price-num">{p.price}</span>
                  <span className="gs-price-per">{p.period}</span>
                </div>
                <ul className="gs-plan-features">
                  {p.features.map((f, i) => (
                    <li key={i}>
                      <span className="gs-check">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className="gs-plan-btn">{p.cta}</button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
