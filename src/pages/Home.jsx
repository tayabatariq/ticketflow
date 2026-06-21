import { Link } from "react-router-dom";

import BuildingLineIcon from 'remixicon-react/BuildingLineIcon';
import Ticket2LineIcon from 'remixicon-react/Ticket2LineIcon';
import Chat3LineIcon from 'remixicon-react/Chat3LineIcon';
import BarChartBoxLineIcon from 'remixicon-react/BarChartBoxLineIcon';
import MailSendLineIcon from 'remixicon-react/MailSendLineIcon';
import ShieldUserLineIcon from 'remixicon-react/ShieldUserLineIcon';
import Footer from "../components/Footer.jsx";
import FeaturesSection from "../components/FeaturesSection.jsx";
import HomeHeader from "../components/HomeHeader.jsx";


const FEATURES = [
  {
    icon: <BuildingLineIcon />,
    title: "Multi-vendor support",
    desc: "Each company gets its own isolated workspace. Data never bleeds across tenants.",
  },
  {
    icon: <Ticket2LineIcon />,
    title: "Smart ticket routing",
    desc: "Vendors assign tickets to the right staff. Track status from open to resolved in real time.",
  },
  {
    icon: <Chat3LineIcon />,
    title: "Live chat",
    desc: "Customers and support agents chat in real time via Socket.io — no page refresh needed.",
  },
  {
    icon: <BarChartBoxLineIcon />,
    title: "Analytics dashboard",
    desc: "Resolution rates, response times, and staff performance — all in one place.",
  },
  {
    icon: <MailSendLineIcon />,
    title: "Automated emails",
    desc: "Customers get instant email notifications when their ticket is resolved.",
  },
  {
    icon: <ShieldUserLineIcon />,
    title: "Role-based access",
    desc: "Super Admin, Vendor, Staff, Customer — every role sees exactly what they need.",
  },
];

const ROLES = [
  {
    role: "Super Admin",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.08)",
    border: "rgba(99,102,241,0.2)",
    items: ["Approve / reject vendors", "Monitor all tickets", "Platform analytics", "Manage users directly"],
  },
  {
    role: "Vendor",
    color: "#0d9488",
    bg: "rgba(13,148,136,0.08)",
    border: "rgba(13,148,136,0.2)",
    items: ["Manage support staff", "Assign tickets", "Company analytics", "Track staff performance"],
  },
  {
    role: "Staff",
    color: "#d97706",
    bg: "rgba(217,119,6,0.08)",
    border: "rgba(217,119,6,0.2)",
    items: ["View assigned tickets", "Update ticket status", "Live chat with customers", "Close resolutions"],
  },
  {
    role: "Customer",
    color: "#e11d48",
    bg: "rgba(225,29,72,0.08)",
    border: "rgba(225,29,72,0.2)",
    items: ["Submit support tickets", "Track ticket status", "Live chat with staff", "Email on resolution"],
  },
];

import ArrowRightUpLineIcon from 'remixicon-react/ArrowRightUpLineIcon';
import UserAddLineIcon from 'remixicon-react/UserAddLineIcon';
import NodeTreeIcon from 'remixicon-react/NodeTreeIcon';
import QuestionAnswerLineIcon from 'remixicon-react/QuestionAnswerLineIcon';

// Is data array ko component ke upar rakh lein
const STEPS = [
  {
    step: "01",
    icon: <UserAddLineIcon className="w-6 h-6 text-indigo-400" />,
    title: "Onboard Vendors",
    desc: "Create dedicated workspaces for different companies instantly. Multi-tenant architecture keeps everything separate."
  },
  {
    step: "02",
    icon: <NodeTreeIcon className="w-6 h-6 text-violet-400" />,
    title: "Smart Routing",
    desc: "Tickets are automatically or manually routed to the exact support staff based on expertise and load."
  },
  {
    step: "03",
    icon: <QuestionAnswerLineIcon className="w-6 h-6 text-pink-400" />,
    title: "Resolve in Real-Time",
    desc: "Agents and customers communicate via live socket chat, updating ticket states on the fly without refreshing."
  }
];

export function HowItWorksSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
      <div className="text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">The Process</span>
        <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 tracking-tight mt-3 mb-4">
          Simple workflow. <br />Powerful results.
        </h2>
        <p className="text-slate-400 max-w-md mx-auto text-base leading-relaxed">
          From registration to final resolution, TicketFlow automates every friction point.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {STEPS.map((s, index) => (
          <div key={index} className="relative bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 hover:border-indigo-500/30 transition-all duration-300 group">
            <div className="absolute top-6 right-8 font-['Syne'] text-4xl font-extrabold text-slate-800 group-hover:text-indigo-900/40 transition-colors">
              {s.step}
            </div>
            <div className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800 mb-6">
              {s.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-200 mb-3">{s.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


import TimerLineIcon from 'remixicon-react/TimerLineIcon';

 function PreviewSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-5 space-y-6 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-400">Live Workspace</span>
          <h2 className="font-['Syne'] text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Track everything at a single glance.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            No messy spreadsheets or scattered channels. See real-time metrics, live agents active, and current workloads in an organized interface built for scale.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs">✓</span>
              Live socket connections active status
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="w-5 h-5 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 text-xs">✓</span>
              Filter by Vendor, Staff, or Category
            </div>
          </div>
        </div>

        {/* Glassmorphism Dashboard Preview Card */}
        <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-xl shadow-2xl shadow-indigo-950/20">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/40 block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/40 block" />
              <span className="w-3 h-3 rounded-full bg-green-500/40 block" />
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase ml-2">Ticket Console</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] uppercase font-bold tracking-wider text-emerald-400 animate-pulse flex items-center gap-1.5">
              <RadioButtonLineIcon className="w-3 h-3" /> Live
            </span>
          </div>

          {/* Dummy Tickets inside the UI mockup */}
          <div className="space-y-3">
            {[
              { id: "#TK-4029", title: "MongoDB connection bleed across workspace", vendor: "Apex Corp", status: "Critical", time: "2m ago", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
              { id: "#TK-4028", title: "Socket connection failing on dashboard unmount", vendor: "Zeta Ltd", status: "In Progress", time: "14m ago", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
              { id: "#TK-4025", title: "Update custom Shopify Liquid pricing schema", vendor: "AlphaStore", status: "Resolved", time: "1h ago", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
            ].map((ticket) => (
              <div key={ticket.id} className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-500">{ticket.id}</span>
                    <span className="text-xs text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">{ticket.vendor}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-300 line-clamp-1">{ticket.title}</p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4 min-w-[140px]">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <TimerLineIcon className="w-3.5 h-3.5" /> {ticket.time}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded border uppercase tracking-wider ${ticket.color}`}>
                    {ticket.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


import RadioButtonLineIcon from 'remixicon-react/RadioButtonLineIcon';
import CheckDoubleLineIcon from 'remixicon-react/CheckDoubleLineIcon';



import { useState } from 'react';
import QuestionLineIcon from 'remixicon-react/QuestionLineIcon';
import ArrowDownSLineIcon from 'remixicon-react/ArrowDownSLineIcon';

const FAQS = [
  {
    q: "Is vendor data strictly isolated from other tenants?",
    a: "Yes. TicketFlow is engineered with absolute multi-tenancy constraints. Every database query filters dynamically via isolated Workspace IDs, structurally guaranteeing that cross-tenant data leakage is completely impossible."
  },
  {
    q: "How does real-time chat handle system load?",
    a: "It architecture runs entirely over WebSockets via Socket.io. Chat messages pass through an asynchronous event loop bypassing heavy HTTP overhead, maintaining peak performance even with thousands of active client sessions."
  },
  {
    q: "Can support agents belong to multiple vendor teams?",
    a: "No, access tokens are cryptographically bound to a single tenant ecosystem. Staff accounts belong exclusively to their respective vendor workspace to protect operational privacy, while Super Admins monitor global analytics."
  },
  {
    q: "How does the system automate ticket routing?",
    a: "TicketFlow features an automated classification pipeline. Based on incoming metadata, priority tiers, and category weights, tickets are instantly dropped into the correct specialized agent queues."
  }
];

export function FaqSection() {
  // Is state mein hum open faq ka index track karenge (null matlab sab closed hain)
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto border-t border-slate-800/60 relative">
      {/* Background Decorative Glow */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center mb-16 relative z-10">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">FAQ</span>
        <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 mt-3 mb-4 tracking-tight">
          Frequently Answered
        </h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Got questions about TicketFlow architecture or system roles? We've mapped out the vital details.
        </p>
      </div>

      <div className="space-y-4 relative z-10">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          
          return (
            <div 
              key={index} 
              className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                isOpen 
                  ? 'bg-slate-900/60 border-indigo-500/40 shadow-lg shadow-indigo-950/20' 
                  : 'bg-slate-900/20 border-slate-800/60 hover:bg-slate-900/40 hover:border-slate-700/50'
              }`}
            >
              {/* Accordion Trigger Button */}
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex gap-4 items-center">
                  <div className={`p-2 rounded-lg transition-colors duration-300 ${isOpen ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-950 text-slate-500'}`}>
                    <QuestionLineIcon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-200 tracking-wide transition-colors group-hover:text-slate-100">
                    {faq.q}
                  </h3>
                </div>
                
                {/* Smooth Rotating Arrow Button */}
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isOpen 
                    ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400 rotate-180' 
                    : 'border-slate-800 bg-slate-950/40 text-slate-400'
                }`}>
                  <ArrowDownSLineIcon className="w-5 h-5" />
                </div>
              </button>

              {/* Animated Collapsible Content Box */}
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  isOpen 
                    ? 'max-h-40 opacity-100 border-t border-slate-800/50' 
                    : 'max-h-0 opacity-0 pointer-events-none'
                }`}
              >
                <div className="p-6 text-sm text-slate-400 leading-relaxed font-normal bg-slate-950/20">
                  {faq.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>


    </section>
  );
}


import ShieldKeyholeLineIcon from 'remixicon-react/ShieldKeyholeLineIcon';
import CodeSSlashLineIcon from 'remixicon-react/CodeSSlashLineIcon';

export function TechTrustSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-2">
            <ShieldKeyholeLineIcon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">Strict Multi-Tenancy</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Data separation guarantees isolation at database layers. Cross-tenant queries are structurally impossible.
          </p>
        </div>

        <div className="space-y-4">
          <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-2">
            <FlashlightLineIcon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">Event-Driven Architecture</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Powered by Node.js events and clean Mongoose triggers. Instant performance regardless of open connections count.
          </p>
        </div>

        <div className="space-y-4">
          <div className="w-10 h-10 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-2">
            <CodeSSlashLineIcon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">Developer-First APIs</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Designed cleanly to structure custom hooks. Scale features up with a predictable, REST-compliant backend structure.
          </p>
        </div>
      </div>
    </section>
  );
}
import BarChart2LineIcon from 'remixicon-react/BarChart2LineIcon';
import PulseLineIcon from 'remixicon-react/PulseLineIcon';
import ArrowUpCircleLineIcon from 'remixicon-react/ArrowUpCircleLineIcon';
import FlashlightLineIcon from 'remixicon-react/FlashlightLineIcon';
import Features from "./Features.jsx";

export function AnalyticsPreviewSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden">
      {/* Subtle Purple Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[300px] bg-violet-500/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Main Grid: Responsive 12-Column layout like your screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT SIDE: The Code-Style Visual Dashboard Console Component */}
        <div className="lg:col-span-7 order-2 lg:order-1 bg-[#091326]/80 border border-slate-800/90 rounded-2xl p-6 backdrop-blur-xl shadow-2xl shadow-indigo-950/40">
          
          {/* Console Header */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/30 block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/30 block" />
              <span className="w-3 h-3 rounded-full bg-green-500/30 block" />
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase ml-2 font-mono">Performance_Metrics</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-violet-500/10 border border-violet-500/20 text-[10px] uppercase font-bold tracking-wider text-violet-400 flex items-center gap-1.5">
              <PulseLineIcon className="w-3 h-3 animate-pulse" /> Active Analytics
            </span>
          </div>

          {/* Console Cards Grid (Metrics Rows) */}
          <div className="space-y-3.5">
            {[
              { 
                metric: "Avg. Resolution Time", 
                value: "14.2 Min", 
                subtext: "Global vendor baseline", 
                badge: "-8.4%", 
                badgeStyle: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
                icon: <FlashlightLineIcon className="w-4 h-4 text-violet-400" />
              },
              { 
                metric: "First Response Latency", 
                value: "48 Sec", 
                subtext: "Socket communication layer", 
                badge: "Optimal", 
                badgeStyle: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
                icon: <PulseLineIcon className="w-4 h-4 text-indigo-400" />
              },
              { 
                metric: "Customer CSAT Score", 
                value: "98.2%", 
                subtext: "Based on last 1,200 tickets", 
                badge: "+2.1%", 
                badgeStyle: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
                icon: <ArrowUpCircleLineIcon className="w-4 h-4 text-pink-400" />
              },
            ].map((row, idx) => (
              <div key={idx} className="bg-[#040d1e]/90 border border-slate-800/60 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 hover:border-slate-700/60">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {row.icon}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-mono font-medium text-slate-500 uppercase tracking-wider">{row.metric}</p>
                    <h4 className="text-xl font-bold text-slate-200 tracking-tight">{row.value}</h4>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4 border-t border-slate-900 sm:border-t-0 pt-2 sm:pt-0">
                  <span className="text-xs text-slate-500 font-normal">{row.subtext}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border tracking-wide ${row.badgeStyle}`}>
                    {row.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Bold Headlines & Feature List */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-6 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Data & Insights</span>
          
          {/* Matching Syne Font & Text Tracking Styles from your image */}
          <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 tracking-tight leading-[1.1] max-w-sm">
            Metrics that drive velocity.
          </h2>
          
          <p className="text-slate-400 text-base leading-relaxed">
            Monitor real-time resolution curves, agent concurrency, and workspace bottlenecks. TicketFlow logs performance data automatically down to the millisecond.
          </p>
          
          {/* Checkbox Rows Matching Your Branding */}
          <div className="space-y-3.5 pt-2">
            <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
              <span className="w-5 h-5 rounded-full bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400 text-xs">
                ✓
              </span>
              Automated service level agreement (SLA) alerts
            </div>
            <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
              <span className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs">
                ✓
              </span>
              Export clean breakdown logs for any tenant
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
<HomeHeader/>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');

        .home {
          min-height: 100vh;
          background: #040d1e;
          color: #e2e8f0;
          font-family: 'DM Sans', 'Segoe UI', sans-serif;
          overflow-x: hidden;
        }

        /* ─── HERO ─── */
        .hero {
          position: relative;
          min-height: 88vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 6rem 1.5rem 4rem;
          overflow: hidden;
        }
        .hero-glow {
          position: absolute;
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 700px;
          height: 500px;
          background: radial-gradient(ellipse at center, rgba(99,102,241,0.25) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(129,140,248,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(129,140,248,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }
        .hero-content { position: relative; max-width: 780px; }
        .hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0.35rem 1rem;
          border-radius: 999px;
          border: 1px solid rgba(129,140,248,0.25);
          background: rgba(99,102,241,0.08);
          font-size: 0.8rem;
          font-weight: 600;
          color: #818cf8;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          margin-bottom: 1.75rem;
        }
        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.6rem, 6vw, 4.4rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -2px;
          color: #f8fafc;
          margin: 0 0 1.25rem;
        }
        .hero-title .accent {
          background: linear-gradient(135deg, #818cf8, #a78bfa, #f472b6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-sub {
          font-size: 1.1rem;
          color: #94a3b8;
          line-height: 1.7;
          max-width: 560px;
          margin: 0 auto 2.5rem;
        }
        .hero-cta {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .btn-primary {
          padding: 0.75rem 2rem;
          border-radius: 8px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          font-size: 0.95rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
          box-shadow: 0 0 24px rgba(99,102,241,0.35);
        }
        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 0 36px rgba(99,102,241,0.5);
        }
        .btn-secondary {
          padding: 0.75rem 2rem;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.12);
          color: #cbd5e1;
          font-size: 0.95rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s;
          background: rgba(255,255,255,0.03);
        }
        .btn-secondary:hover {
          border-color: rgba(255,255,255,0.24);
          background: rgba(255,255,255,0.06);
          color: #f1f5f9;
        }

        /* ─── STATS ─── */
        .stats-bar {
          display: flex;
          justify-content: center;
          gap: 0;
          border-top: 1px solid rgba(255,255,255,0.06);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
        }
        .stat-item {
          flex: 1;
          max-width: 220px;
          padding: 1.75rem 1.5rem;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.06);
        }
        .stat-item:last-child { border-right: none; }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: #f1f5f9;
          line-height: 1;
        }
        .stat-label { font-size: 0.8rem; color: #64748b; margin-top: 4px; }

        /* ─── SECTIONS ─── */
        .section { padding: 5rem 1.5rem; max-width: 1100px; margin: 0 auto; }
        .section-tag {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #818cf8;
          margin-bottom: 0.75rem;
        }
        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 3.5vw, 2.6rem);
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -1px;
          line-height: 1.15;
          margin: 0 0 1rem;
        }
        .section-sub {
          font-size: 1rem;
          color: #64748b;
          max-width: 480px;
          line-height: 1.7;
          margin: 0 0 3rem;
        }

        /* ─── FEATURES GRID ─── */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1px;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255,255,255,0.04);
        }
        .feature-card {
          padding: 2rem;
          background: #040d1e;
          transition: background 0.2s;
        }
        .feature-card:hover { background: rgba(99,102,241,0.05); }
        .feature-icon {
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }
        .feature-title {
          font-size: 1rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0 0 0.5rem;
        }
        .feature-desc { font-size: 0.875rem; color: #64748b; line-height: 1.65; margin: 0; }

        /* ─── ROLES ─── */
        .roles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1rem;
        }
        .role-card {
          padding: 1.75rem;
          border-radius: 12px;
          border: 1px solid;
          transition: transform 0.2s;
        }
        .role-card:hover { transform: translateY(-3px); }
        .role-name {
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .role-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.875rem;
          color: #94a3b8;
          padding: 0.3rem 0;
        }
        .role-check { font-size: 0.8rem; margin-top: 2px; flex-shrink: 0; }

        /* ─── CTA BANNER ─── */
        .cta-banner {
          margin: 2rem auto 5rem;
          max-width: 1100px;
          padding: 0 1.5rem;
        }
        .cta-inner {
          position: relative;
          border-radius: 20px;
          padding: 4rem 3rem;
          text-align: center;
          overflow: hidden;
          background: linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1));
          border: 1px solid rgba(99,102,241,0.2);
        }
        .cta-inner::before {
          content: '';
          position: absolute;
          top: -60px;
          left: 50%;
          transform: translateX(-50%);
          width: 400px;
          height: 200px;
          background: radial-gradient(ellipse, rgba(99,102,241,0.3) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 800;
          color: #f8fafc;
          letter-spacing: -1px;
          margin: 0 0 0.75rem;
          position: relative;
        }
        .cta-sub { color: #94a3b8; font-size: 1rem; margin: 0 0 2rem; position: relative; }
        .cta-btns { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; position: relative; }

        /* ─── FOOTER ─── */
        .footer {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 2rem 1.5rem;
          text-align: center;
          font-size: 0.8rem;
          color: #334155;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-content { animation: fadeUp 0.7s ease both; }
      `}</style>

      <div className="home">
        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="hero-pill"> Multi-Vendor Support Platform</div>
            <h1 className="hero-title">
              Customer support,<br />
              <span className="accent">done right.</span>
            </h1>
            <p className="hero-sub">
              TicketFlow brings vendors, staff, and customers together in one secure platform —
              with real-time chat, automated emails, and role-based dashboards built in.
            </p>
            <div className="hero-cta">
              <Link to="/register" className="btn-primary">Get Started Free</Link>
              <Link to="/login" className="btn-secondary">Sign In →</Link>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <div className="stats-bar">
          {[
            { num: "4", label: "User roles" },
            { num: "∞", label: "Vendors supported" },
            { num: "RT", label: "Real-time chat" },
            { num: "100%", label: "Tenant isolated" },
          ].map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── FEATURES ── */}
        <div className="section">
          <div className="section-tag">What's included</div>
          <h2 className="section-title">Everything your support<br />team needs</h2>
          <p className="section-sub">
            From multi-tenant isolation to live chat — TicketFlow handles the complexity so you don't have to.
          </p>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── ROLES ── */}
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="section-tag">Role-based access</div>
          <h2 className="section-title">One platform,<br />four roles</h2>
          <p className="section-sub">
            Every user sees exactly what they need — nothing more, nothing less.
          </p>
          <div className="roles-grid">
            {ROLES.map((r) => (
              <div
                key={r.role}
                className="role-card"
                style={{ background: r.bg, borderColor: r.border }}
              >
                <div className="role-name" style={{ color: r.color }}>{r.role}</div>
                {r.items.map((item) => (
                  <div className="role-item" key={item}>
                    <span className="role-check" style={{ color: r.color }}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="cta-banner">
          <div className="cta-inner">
            <h2 className="cta-title">Ready to streamline<br />your support?</h2>
            <p className="cta-sub">Set up your vendor account in minutes. No credit card required.</p>
            <div className="cta-btns">
              <Link to="/register" className="btn-primary">Create Account</Link>
              <Link to="/login" className="btn-secondary">Already have one? Sign in</Link>
            </div>
          </div>
        </div>

       
      </div>

     
  <div className="home">
    {/* 1. HERO */}
    {/* 2. STATS */}
    {/* 3. FEATURES */}
    {/* 4. ROLES */}

    {/* ── Naye Tailwind Sections Yahan Add Karein ── */}
    
<HowItWorksSection />
    <PreviewSection />
    <TechTrustSection />
    <FaqSection />

    <AnalyticsPreviewSection/>
      <FeaturesSection/>

    {/* 9. CTA BANNER */}
    <Footer/>
  </div>

    </>
  );
}
