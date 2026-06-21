import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { useState } from 'react';
import ShieldKeyholeLineIcon from 'remixicon-react/ShieldKeyholeLineIcon';
import PulseLineIcon from 'remixicon-react/PulseLineIcon';
import Message3LineIcon from 'remixicon-react/Message3LineIcon';
import MailSendLineIcon from 'remixicon-react/MailSendLineIcon';
import SpeedLineIcon from 'remixicon-react/SpeedLineIcon';
import ServerLineIcon from 'remixicon-react/ServerLineIcon';
import TerminalBoxLineIcon from 'remixicon-react/TerminalBoxLineIcon';
import LinkMIcon from 'remixicon-react/LinkMIcon';
import ArrowRightUpLineIcon from 'remixicon-react/ArrowRightUpLineIcon';
import CheckLineIcon from 'remixicon-react/CheckLineIcon';
// ─── DATA ────────────────────────────────────────────────────────────────────
import ShareForwardBoxLineIcon from 'remixicon-react/ShareForwardBoxLineIcon';
import CodeBoxLineIcon from 'remixicon-react/CodeBoxLineIcon';
import PlugLineIcon from 'remixicon-react/PlugLineIcon';
import RadioButtonLineIcon from 'remixicon-react/RadioButtonLineIcon';

export function IntegrationSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden group">
      {/* Subtle Cyan Background Aurora */}
      <div className="absolute top-1/2 right-1/3 w-[450px] h-[250px] bg-cyan-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Visual Integration Connectors Graphic (7-Cols) */}
        <div className="lg:col-span-7 bg-[#050d1a]/80 border border-slate-800/90 rounded-2xl p-6 backdrop-blur-xl order-2 lg:order-1 space-y-4">
          
          {/* Console Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/30 block" />
              <div className="text-slate-500 font-mono text-[11px] ml-1 font-medium tracking-wide">
                webhook_dispatcher.config
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded flex items-center gap-1">
              <RadioButtonLineIcon className="w-3 h-3 animate-pulse" /> Listening
            </span>
          </div>

          {/* Connected Network Nodes Row 1: Shopify */}
          <div className="bg-[#030914] border border-slate-800/60 rounded-xl p-4 flex items-center justify-between gap-4 transition-all hover:border-slate-700/60">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs font-mono">
                SH
              </div>
              <div className="space-y-0.5 text-left">
                <h4 className="text-sm font-bold text-slate-200">Shopify Custom Price Schema</h4>
                <p className="text-[11px] text-slate-500 font-mono">Triggers: dynamic_costing_liquid_update</p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-950 border border-slate-800 px-2.5 py-1 rounded">
              Connected
            </span>
          </div>

          {/* Connected Network Nodes Row 2: Slack Webhooks */}
          <div className="bg-[#030914] border border-slate-800/60 rounded-xl p-4 flex items-center justify-between gap-4 transition-all hover:border-slate-700/60">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 font-bold text-xs font-mono">
                SL
              </div>
              <div className="space-y-0.5 text-left">
                <h4 className="text-sm font-bold text-slate-200">Slack Dispatch Alerts</h4>
                <p className="text-[11px] text-slate-500 font-mono">Payload: incoming_ticket_critical_stream</p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-950 border border-slate-800 px-2.5 py-1 rounded">
              Active
            </span>
          </div>

          {/* Connected Network Nodes Row 3: Custom REST API */}
          <div className="bg-[#030914] border border-slate-800/60 rounded-xl p-4 flex items-center justify-between gap-4 transition-all hover:border-slate-700/60">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <CodeBoxLineIcon className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 text-left">
                <h4 className="text-sm font-bold text-slate-200">Custom Dev API Triggers</h4>
                <p className="text-[11px] text-slate-500 font-mono">Method: POST // payload_delivery_hook</p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/5 border border-cyan-500/20 px-2.5 py-1 rounded tracking-wide">
              200 OK
            </span>
          </div>

        </div>

        {/* RIGHT COLUMN: Headlines & Capabilities Narrative (5-Cols) */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 font-mono text-xs font-semibold">
            <PlugLineIcon className="w-3.5 h-3.5" /> API Gateways
          </div>

          <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 tracking-tight leading-[1.1]">
            Connect your existing toolkit.
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            TicketFlow doesn't live in isolation. Broadcast ticket events, customer messages, and vendor analytics logs straight to external platforms through real-time encrypted webhook endpoints.
          </p>

          <div className="w-12 h-px bg-slate-800" />

          {/* Features check bullet list */}
          <div className="space-y-3 font-medium text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <ShareForwardBoxLineIcon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              Custom headers & bearer authentication support
            </div>
            <div className="flex items-center gap-2">
              <ShareForwardBoxLineIcon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              Automatic retry pipeline for failing endpoints
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Services() {
     const [activeTab, setActiveTab] = useState(0);

  // Data for Interactive System Nodes (Section 3)
  const SYSTEM_NODES = [
    {
      title: "WebSocket Dispatcher",
      code: `// Real-Time Socket Connection Pool
io.on("connection", (socket) => {
  const tenantChannel = socket.handshake.query.tenantId;
  socket.join(tenantChannel);
  
  socket.on("ticket_message", (payload) => {
    io.to(tenantChannel).emit("push_msg", payload);
  });
});`,
      desc: "Handles live persistent messaging pipelines bypassing normal server polling queues."
    },
    {
      title: "Mongoose Query Guard",
      code: `// Scope Isolation Query Hook
ticketSchema.pre('find', function() {
  const currentTenant = this.getOptions().tenantId;
  if (currentTenant) {
    this.where({ tenantId: currentTenant });
  }
});`,
      desc: "Injects strict multi-tenancy layer filters directly into MongoDB query builders natively."
    }
  ];
  return (
   <>
   <Navbar/>
     <div className="min-h-screen bg-[#040d1e] text-slate-200 overflow-hidden">
      
      {/* ── SECTION 1: CINEMATIC SYSTEM HEADER (Minimal Layout) ── */}
      <section className="pt-28 pb-20 px-6 max-w-5xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-500/[0.04] rounded-full blur-[130px] pointer-events-none" />
        <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-indigo-400">Our Capabilities Matrix</span>
        <h1 className="font-['Syne'] text-4xl md:text-6xl font-extrabold text-slate-100 tracking-tight mt-3 mb-5">
          Enterprise support,<br />packaged as microservices.
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Explore the technical infrastructure tiers driving TicketFlow. From automated routing pipelines to deep tenant cryptographic guards—we treat customer care as high-performance computing.
        </p>
      </section>


      {/* ── SECTION 2: THE 3-PILLAR SERVICE CORES (Hover Card Grid Layout) ── */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {[
          {
            icon: <ShieldKeyholeLineIcon className="w-5 h-5 text-indigo-400" />,
            title: "Multi-Tenant Cloud Guard",
            desc: "Complete operational isolation for businesses. Spin up independent sub-vendors under a centralized platform control map without risk of query leakage."
          },
          {
            icon: <PulseLineIcon className="w-5 h-5 text-violet-400" />,
            title: "Live Asynchronous Streams",
            desc: "Persistent event-driven connections powered by Socket.io. Chat, route state changes, and updates execute cleanly across all client terminals in real-time."
          },
          {
            icon: <CodeBoxLineIcon className="w-5 h-5 text-pink-400" />,
            title: "Granular RBAC Pipeline",
            desc: "Cryptographically bound role routers ensure Super Admins, Vendors, Support Agents, and Customers view contextually specific system structures."
          }
        ].map((core, i) => (
          <div key={i} className="bg-[#050d1a]/50 border border-slate-800 rounded-2xl p-8 hover:border-indigo-500/30 hover:bg-[#060f1f] transition-all duration-300 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-center mb-6 shadow-md">
              {core.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-100 tracking-wide font-['Syne'] mb-3">{core.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">{core.desc}</p>
          </div>
        ))}
      </section>


      {/* ── SECTION 3: INTERACTIVE RUNTIME CODE MICRO-GRID (Split Layout) ── */}
      <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Interactive Selection Handles */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-pink-400">Programmable Triggers</span>
          <h2 className="font-['Syne'] text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Services backed by transparent architecture.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Click across our core processing engines to observe how request pipelines process traffic safely on the backend server blocks.
          </p>
          
          <div className="space-y-2 pt-2">
            {SYSTEM_NODES.map((node, idx) => (
              <button
                key={idx} onClick={() => setActiveTab(idx)}
                className={`w-full p-4 rounded-xl text-left border transition-all flex flex-col gap-1 ${
                  activeTab === idx 
                    ? 'bg-slate-900/60 border-indigo-500/40' 
                    : 'bg-slate-950/20 border-slate-900 hover:border-slate-800'
                }`}
              >
                <span className="text-sm font-bold text-slate-200">{node.title}</span>
                <span className="text-xs text-slate-500 line-clamp-1">{node.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Code Console Interface Box */}
        <div className="lg:col-span-7 bg-[#050d1a] border border-slate-800/90 rounded-2xl p-5 font-mono text-xs text-left shadow-2xl">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4 text-slate-500">
            <TerminalBoxLineIcon className="w-4 h-4 text-indigo-400" />
            <span>src/services/runtime_telemetry.log</span>
          </div>
          <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-4 overflow-x-auto min-h-[160px]">
            <pre className="text-indigo-300 leading-relaxed whitespace-pre">
              <code>{SYSTEM_NODES[activeTab].code}</code>
            </pre>
          </div>
        </div>
      </section>


      {/* ── SECTION 4: THE TECHNICAL PERFORMANCE MATRIX (Asymmetric Feature Stats) ── */}
      <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-violet-500/[0.02] rounded-full blur-[100px] pointer-events-none" />

        {/* Left Side Visual Metrics Block Cluster */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1">
          {[
            { label: "Real-Time Latency", val: "< 14ms", desc: "Socket dispatch queue relay runtime metric intervals.", color: "from-indigo-400 to-violet-500" },
            { label: "Mongoose Isolation", val: "100%", desc: "Cryptographic system validation guard limits across schemas.", color: "from-pink-400 to-rose-500" }
          ].map((stat, i) => (
            <div key={i} className="p-8 rounded-2xl bg-[#060e1c] border border-slate-800/80 text-left space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">{stat.label}</span>
              <div className={`font-['Syne'] text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}>
                {stat.val}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-900">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Right Side Content Narrative */}
        <div className="lg:col-span-5 order-1 lg:order-2 text-left space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400">Velocity Standards</span>
          <h2 className="font-['Syne'] text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Optimized for multi-vendor volume.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            By avoiding blocking loops at database triggers, our service layers scale independently without core performance degradation during high parallel query events.
          </p>
        </div>
      </section>


      {/* ── SECTION 5: STEP-BY-STEP SERVICE PIPELINE FLOW (Horizontal Roadmap) ── */}
      <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 text-center">
        <div className="mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">Operational Logic</span>
          <h2 className="font-['Syne'] text-3xl md:text-4xl font-extrabold text-slate-100 mt-2">The Inbound Pipeline Flow</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {[
            { num: "01", name: "Token Ingress", body: "User connects via JWT parameters; system isolates organization context rules automatically." },
            { num: "02", name: "Asynchronous Queue", body: "Socket routing algorithms select designated support worker sockets under micro-seconds." },
            { num: "03", name: "Automated Push", body: "Nodemailer event workers fire instant confirmation states straight to target client mailboxes." }
          ].map((pipe, idx) => (
            <div key={idx} className="bg-slate-900/20 border border-slate-800/60 rounded-xl p-6 text-left relative group">
              <div className="font-['Syne'] text-3xl font-extrabold text-slate-800 group-hover:text-indigo-900/30 transition-colors mb-4">{pipe.num}</div>
              <h4 className="text-base font-bold text-slate-200 mb-2">{pipe.name}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{pipe.body}</p>
            </div>
          ))}
        </div>
      </section>


    


      {/* ── SECTION 7: SERVICE LEVEL CTA CLOSURE BANNER ── */}
      <section className="py-20 max-w-5xl mx-auto px-6 mb-12">
        <div className="border border-slate-800/80 bg-gradient-to-br from-[#060e1c] to-[#040d1e] rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-36 bg-indigo-500/10 rounded-full blur-[70px] pointer-events-none" />
          <h2 className="font-['Syne'] text-2xl md:text-4xl font-extrabold text-slate-100 tracking-tight mb-3">Ready to transform your support infrastructure?</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">Deploy a robust system context. Scale features, protect data records, secure routing paths inside minutes.</p>
          <button className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs font-mono tracking-widest uppercase transition-all shadow-lg shadow-indigo-950/50">
            Provision Cluster Free
          </button>
        </div>
      </section>
<IntegrationSection/>

      {/* GLOBAL FOOTER IMPORT RENDER */}
      <Footer />
    </div>
<Footer/>
    </>
  );
}
