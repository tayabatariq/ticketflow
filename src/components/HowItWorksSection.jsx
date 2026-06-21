// HowItWorksSection.jsx — Self-contained, no external CSS needed
// Layout: Left = dark bg with stacked 3D animated blue boxes + overlay text
//         Right = image (professional photo)
// Usage: <HowItWorksSection />

import { useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "Vendor Registers & Gets Approved",
    desc: "Company signs up, Super Admin reviews and approves the vendor account.",
  },
  {
    num: "02",
    title: "Staff Onboarded & Tickets Assigned",
    desc: "Vendor adds support staff, customers submit tickets, staff gets assigned.",
  },
  {
    num: "03",
    title: "Live Chat & Real-Time Updates",
    desc: "Staff and customer chat live via Socket.io. Status updates trigger auto-emails.",
  },
  {
    num: "04",
    title: "Analytics & Performance Tracked",
    desc: "Vendors monitor resolution rates, staff performance and ticket trends.",
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .hiw-section {
    background: #080b18;
    padding: 100px 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    overflow: hidden;
  }

  .hiw-inner {
    max-width: 1100px;
    width: 100%;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 0;
    align-items: stretch;
    border-radius: 20px;
    overflow: hidden;
  }

  /* ── LEFT PANEL ── */
  .hiw-left {
    background: #0c1030;
    position: relative;
    padding: 56px 44px 56px 44px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    min-height: 540px;
  }

  /* background grid lines */
  .hiw-left::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(99,120,255,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,120,255,0.06) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  /* 3D boxes container */
  .hiw-boxes {
    position: absolute;
    bottom: -10px;
    left: 0;
    right: 0;
    height: 260px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 12px;
    padding: 0 30px;
    perspective: 1000px;
    pointer-events: none;
  }

  .hiw-box-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: all;
  }

  .hiw-box {
    border-radius: 10px;
    width: 70px;
    background: linear-gradient(160deg, #1e2d8a 0%, #0d1a5c 60%, #070e38 100%);
    border: 1px solid rgba(99,120,255,0.35);
    position: relative;
    cursor: pointer;
    transition: transform 0.45s cubic-bezier(0.23,1,0.32,1),
                box-shadow 0.4s ease,
                border-color 0.4s ease;
    transform-style: preserve-3d;
    /* top face shine */
  }

  .hiw-box::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 6px;
    background: linear-gradient(90deg, rgba(140,160,255,0.5), rgba(99,120,255,0.15));
    border-radius: 10px 10px 0 0;
    opacity: 0.7;
  }

  .hiw-box:hover {
    transform: rotateX(-18deg) rotateY(10deg) translateY(-18px) scale(1.06);
    box-shadow:
      0 30px 60px rgba(60,80,255,0.45),
      0 0 40px rgba(80,100,255,0.2),
      inset 0 1px 0 rgba(180,200,255,0.3);
    border-color: rgba(150,180,255,0.7);
  }

  /* individual box heights */
  .hiw-b1 { height: 90px; }
  .hiw-b2 { height: 150px; }
  .hiw-b3 { height: 210px; }
  .hiw-b4 { height: 130px; }
  .hiw-b5 { height: 170px; }
  .hiw-b6 { height: 100px; }

  /* glow at base of each box */
  .hiw-box-base {
    width: 70px;
    height: 14px;
    border-radius: 50%;
    background: radial-gradient(ellipse, rgba(99,120,255,0.4) 0%, transparent 70%);
    margin-top: 4px;
    transition: opacity 0.4s;
    opacity: 0.6;
  }
  .hiw-box-wrap:hover .hiw-box-base { opacity: 1; }

  /* overlay text on left panel */
  .hiw-left-text {
    position: relative;
    z-index: 2;
  }

  .hiw-left-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(140,160,255,0.7);
    margin-bottom: 14px;
  }

  .hiw-left-heading {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 30px;
    line-height: 1.15;
    color: #e8eeff;
    margin: 0 0 12px;
    letter-spacing: -0.025em;
    max-width: 320px;
  }

  .hiw-left-heading span {
    background: linear-gradient(90deg, #7b93ff 0%, #c77dff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hiw-left-sub {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: rgba(160,180,255,0.5);
    line-height: 1.6;
    max-width: 300px;
    margin: 0;
  }

  /* tag chips */
  .hiw-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 22px;
    position: relative;
    z-index: 2;
  }

  .hiw-tag {
    background: rgba(99,120,255,0.1);
    border: 1px solid rgba(99,120,255,0.25);
    border-radius: 20px;
    padding: 4px 12px;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    color: rgba(160,185,255,0.7);
    font-weight: 500;
  }

  /* ── RIGHT PANEL ── */
  .hiw-right {
    background: #f5f5f0;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  /* top image area */
  .hiw-img-wrap {
    flex: 1;
    background: #1a1a2e;
    position: relative;
    overflow: hidden;
    min-height: 300px;
  }

  /* placeholder image — replace with your <img> tag */
  .hiw-img-placeholder {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* image overlay gradient */
  .hiw-img-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(8,11,24,0.1) 0%, rgba(8,11,24,0.0) 100%);
    pointer-events: none;
  }

  /* bottom content area */
  .hiw-right-content {
    background: #ffffff;
    padding: 36px 36px 40px;
  }

  .hiw-steps {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .hiw-step {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(0,0,0,0.07);
  }
  .hiw-step:last-child { border-bottom: none; padding-bottom: 0; }

  .hiw-step-num {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 12px;
    color: #6378ff;
    min-width: 22px;
    padding-top: 2px;
    letter-spacing: 0.04em;
  }

  .hiw-step-body {}

  .hiw-step-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 14px;
    color: #0d0f1e;
    margin: 0 0 4px;
  }

  .hiw-step-desc {
    font-family: 'DM Sans', sans-serif;
    font-size: 12.5px;
    color: #6b7280;
    line-height: 1.55;
    margin: 0;
  }

  .hiw-right-cta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 26px;
    background: #0d0f1e;
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    padding: 11px 22px;
    border-radius: 8px;
    text-decoration: none;
    transition: background 0.2s, transform 0.2s;
    border: none;
    cursor: pointer;
  }
  .hiw-right-cta:hover { background: #1e2060; transform: translateY(-1px); }
  .hiw-arr { display: inline-block; transition: transform 0.2s; }
  .hiw-right-cta:hover .hiw-arr { transform: translateX(3px); }

  @media (max-width: 768px) {
    .hiw-inner { grid-template-columns: 1fr; }
    .hiw-left { min-height: 380px; }
    .hiw-left-heading { font-size: 24px; }
    .hiw-section { padding: 60px 16px; }
  }
`;

// 3D box heights for the stacked bar chart look
const boxHeights = [90, 150, 210, 130, 170, 100];

function AnimatedBox({ height }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    const rX = (y / (r.height / 2)) * -12;
    const rY = (x / (r.width / 2)) * 12;
    el.style.transform = `rotateX(${rX}deg) rotateY(${rY}deg) translateY(-18px) scale(1.06)`;
    el.style.boxShadow = "0 30px 60px rgba(60,80,255,0.45), 0 0 40px rgba(80,100,255,0.2)";
    el.style.borderColor = "rgba(150,180,255,0.7)";
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "rotateX(0) rotateY(0) translateY(0) scale(1)";
    el.style.boxShadow = "none";
    el.style.borderColor = "rgba(99,120,255,0.35)";
  };

  return (
    <div className="hiw-box-wrap">
      <div
        ref={ref}
        className="hiw-box"
        style={{ height }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      />
      <div className="hiw-box-base" />
    </div>
  );
}

export default function HomeHeader() {
  return (
    <>
      <style>{styles}</style>
      <section className="hiw-section">
        <div className="hiw-inner">

          {/* ── LEFT: dark panel with 3D boxes ── */}
          <div className="hiw-left">

            {/* heading text */}
            <div className="hiw-left-text">
              <p className="hiw-left-label">How TicketFlow Works</p>
              <h2 className="hiw-left-heading">
                A platform built for <span>every role.</span>
              </h2>
              <p className="hiw-left-sub">
                From vendor onboarding to real-time customer support —
                TicketFlow handles the entire lifecycle in one place.
              </p>

              <div className="hiw-tags">
                {["React.js", "Node.js", "MongoDB", "Socket.io", "JWT", "Nodemailer"].map((t) => (
                  <span key={t} className="hiw-tag">{t}</span>
                ))}
              </div>
            </div>

            {/* 3D animated boxes at bottom */}
            <div className="hiw-boxes">
              {boxHeights.map((h, i) => (
                <AnimatedBox key={i} height={h} />
              ))}
            </div>
          </div>

          {/* ── RIGHT: image + steps ── */}
          <div className="hiw-right">

            {/* Image — replace src with your actual image */}
            <div className="hiw-img-wrap">
              <img
                className="hiw-img-placeholder"
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Support team working together"
              />
            </div>

            {/* Steps list */}
            <div className="hiw-right-content">
              <div className="hiw-steps">
                {steps.map((s) => (
                  <div key={s.num} className="hiw-step">
                    <span className="hiw-step-num">{s.num}</span>
                    <div className="hiw-step-body">
                      <p className="hiw-step-title">{s.title}</p>
                      <p className="hiw-step-desc">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a href="/get-started" className="hiw-right-cta">
                Get Started <span className="hiw-arr">→</span>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
