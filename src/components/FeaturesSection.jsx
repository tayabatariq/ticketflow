// FeaturesSection.jsx — Self-contained, no external CSS needed
// Just import and use: <FeaturesSection />

import { useRef } from "react";

const features = [
  {
    icon: "👥",
    title: "Role-Based Access",
    desc: "Super Admin, Vendor, Staff & Customer — each with their own secure dashboard.",
  },
  {
    icon: "💬",
    title: "Real-Time Chat",
    desc: "Live Socket.io chat between customers and support staff per ticket.",
  },
  {
    icon: "📧",
    title: "Automated Emails",
    desc: "Nodemailer sends auto-emails on ticket updates and resolutions.",
  },
  {
    icon: "🏢",
    title: "Multi-Vendor",
    desc: "Full tenant isolation — vendors never see each other's data.",
  },
  {
    icon: "📊",
    title: "Analytics",
    desc: "Track resolution rates, staff performance, and ticket trends.",
  },
  {
    icon: "🔒",
    title: "JWT Security",
    desc: "bcryptjs hashing + email verification + role-based auth.",
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');

  .tf-feat-section {
    background: #0a0d1a;
    padding: 90px 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
  .tf-feat-inner {
    max-width: 1100px;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }
  .tf-feat-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    perspective: 900px;
  }
  .tf-feat-box {
    background: linear-gradient(135deg, #1a2060 0%, #0d1540 100%);
    border: 1px solid rgba(99,120,255,0.25);
    border-radius: 14px;
    padding: 22px 18px 18px;
    cursor: default;
    transform-style: preserve-3d;
    transition: box-shadow 0.4s ease, border-color 0.4s ease;
    position: relative;
    overflow: hidden;
    min-height: 130px;
    box-sizing: border-box;
  }
  .tf-feat-box:hover {
    box-shadow: 0 20px 50px rgba(80,100,255,0.3);
    border-color: rgba(120,150,255,0.6);
  }
  .tf-feat-glow {
    position: absolute;
    top: -20px; right: -20px;
    width: 80px; height: 80px;
    background: radial-gradient(circle, rgba(99,120,255,0.25) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .tf-feat-box:hover .tf-feat-glow { opacity: 1; }
  .tf-feat-icon {
    width: 36px; height: 36px;
    border-radius: 10px;
    background: rgba(99,120,255,0.15);
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    margin-bottom: 12px;
    transition: background 0.3s;
  }
  .tf-feat-box:hover .tf-feat-icon { background: rgba(99,120,255,0.3); }
  .tf-feat-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 13.5px;
    color: #c8d4ff;
    margin: 0 0 5px;
  }
  .tf-feat-desc {
    font-size: 11.5px;
    color: rgba(180,195,255,0.5);
    line-height: 1.55;
    margin: 0;
  }
  .tf-feat-content { font-family: 'DM Sans', sans-serif; }
  .tf-feat-badge {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(99,120,255,0.1);
    border: 1px solid rgba(99,120,255,0.3);
    border-radius: 30px;
    padding: 5px 14px;
    font-size: 11px; color: #8ba3ff; font-weight: 500;
    letter-spacing: 0.06em; text-transform: uppercase;
    margin-bottom: 22px;
  }
  .tf-feat-dot {
    width: 6px; height: 6px;
    border-radius: 50%; background: #6378ff;
    animation: tfPulse 2s infinite;
  }
  @keyframes tfPulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.5; transform:scale(1.4); }
  }
  .tf-feat-heading {
    font-family: 'Syne', sans-serif;
    font-weight: 800; font-size: 38px;
    line-height: 1.12; color: #f0f4ff;
    margin: 0 0 16px; letter-spacing: -0.03em;
  }
  .tf-feat-heading span {
    background: linear-gradient(90deg, #7b93ff 0%, #c77dff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .tf-feat-sub {
    font-size: 15px; color: rgba(180,195,255,0.55);
    line-height: 1.7; margin: 0 0 30px; max-width: 420px;
  }
  .tf-feat-stats {
    display: flex; align-items: center;
    gap: 28px; margin-bottom: 34px;
  }
  .tf-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 28px; font-weight: 800;
    color: #c8d4ff; letter-spacing: -0.03em; line-height: 1;
  }
  .tf-stat-label {
    font-size: 12px; color: rgba(180,195,255,0.4); margin-top: 3px;
  }
  .tf-stat-div {
    width: 1px; height: 38px;
    background: rgba(99,120,255,0.2);
  }
  .tf-feat-cta {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #4a5fff 0%, #8b5cf6 100%);
    border-radius: 10px; padding: 13px 26px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 500;
    color: #fff; text-decoration: none;
    transition: opacity 0.2s, transform 0.2s;
    border: none; cursor: pointer;
  }
  .tf-feat-cta:hover { opacity: 0.85; transform: translateY(-1px); }
  .tf-cta-arr { display: inline-block; transition: transform 0.2s; }
  .tf-feat-cta:hover .tf-cta-arr { transform: translateX(3px); }
  @media (max-width: 768px) {
    .tf-feat-inner { grid-template-columns: 1fr; gap: 40px; }
    .tf-feat-heading { font-size: 26px; }
    .tf-feat-section { padding: 60px 20px; }
  }
`;

function FeatureBox({ feature }) {
  const boxRef = useRef(null);

  const handleMouseMove = (e) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rX = ((y - cy) / cy) * -10;
    const rY = ((x - cx) / cx) * 10;
    box.style.transform = `rotateX(${rX}deg) rotateY(${rY}deg) translateZ(16px) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    if (boxRef.current)
      boxRef.current.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0) scale(1)";
  };

  return (
    <div
      ref={boxRef}
      className="tf-feat-box"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="tf-feat-glow" />
      <div className="tf-feat-icon">{feature.icon}</div>
      <p className="tf-feat-title">{feature.title}</p>
      <p className="tf-feat-desc">{feature.desc}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <>
      <style>{styles}</style>
      <section className="tf-feat-section">
        <div className="tf-feat-inner">

          {/* LEFT: 3D box grid */}
          <div className="tf-feat-grid">
            {features.map((f, i) => (
              <FeatureBox key={i} feature={f} />
            ))}
          </div>

          {/* RIGHT: content */}
          <div className="tf-feat-content">
            <div className="tf-feat-badge">
              <span className="tf-feat-dot" />
              Production-Grade Platform
            </div>

            <h2 className="tf-feat-heading">
              Everything your support<br />
              team <span>needs to scale.</span>
            </h2>

            <p className="tf-feat-sub">
              TicketFlow brings vendors, staff, and customers into one secure
              system — with real-time chat, automated workflows, and role-specific
              dashboards built in from day one.
            </p>

            <div className="tf-feat-stats">
              <div>
                <div className="tf-stat-num">4</div>
                <div className="tf-stat-label">User Roles</div>
              </div>
              <div className="tf-stat-div" />
              <div>
                <div className="tf-stat-num">∞</div>
                <div className="tf-stat-label">Vendors</div>
              </div>
              <div className="tf-stat-div" />
              <div>
                <div className="tf-stat-num">100%</div>
                <div className="tf-stat-label">Data Isolation</div>
              </div>
            </div>

            <a href="/features" className="tf-feat-cta">
              Explore Features <span className="tf-cta-arr">→</span>
            </a>
          </div>

        </div>
      </section>
    </>
  );
}