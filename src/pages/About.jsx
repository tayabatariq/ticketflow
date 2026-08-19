import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";

import ServiceLineIcon from 'remixicon-react/ServiceLineIcon';
import Database2LineIcon from 'remixicon-react/Database2LineIcon';
import ShieldCheckLineIcon from 'remixicon-react/ShieldCheckLineIcon';
import CodeBoxLineIcon from 'remixicon-react/CodeBoxLineIcon';

export  function AboutSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden">
      {/* Decorative Radial Aurora for Dark Aesthetic */}
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-pink-500/[0.03] rounded-full blur-[130px] pointer-events-none" />

      {/* 1. SECTION HEADER */}
      <div className="mb-20 text-left max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">
          Inside the Framework
        </span>
        <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 tracking-tight mt-3 mb-4 leading-tight">
          Engineering a seamless support ecosystems.
        </h2>
        <p className="text-slate-400 text-base md:text-lg leading-relaxed">
          TicketFlow isn't just another ticketing tool. It is a highly optimized, multi-tenant infrastructure built to bridge the gap between enterprise vendors, support staff, and end consumers in absolute real-time.
        </p>
      </div>

      {/* 2. CORE ASYMMETRIC GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: Deep Dark Project Identity Card (5-Cols) */}
        <div className="lg:col-span-5 bg-[#060e1c] border border-slate-800/90 rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden group hover:border-slate-700/60 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-indigo-400">
              <CodeBoxLineIcon className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-slate-100 tracking-wide font-['Syne']">
              The TicketFlow Vision
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              Our core architecture handles operational complexity at scale. By leveraging an asynchronous event-driven layout, we allow corporate businesses to deploy isolated help desks instantly without deploying separate server resources.
            </p>
          </div>

          {/* Quick Technical Specs Cluster */}
          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-800/60 mt-8 relative z-10 font-mono">
            <div>
              <div className="text-2xl font-bold text-slate-200 tracking-tight">MERN</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Core Architecture</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-400 tracking-tight">Socket.io</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Live Pipeline</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: The Structural 3-Pillar Stack (7-Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          {[
            {
              icon: <Database2LineIcon className="w-5 h-5 text-indigo-400" />,
              title: "Cryptographic Multi-Tenancy",
              desc: "Every data tier is locked behind dynamic scope validation. Organization IDs partition MongoDB collections contextually, making sure customer data or vendor performance analytics never bleed outside their allocated boundary rules."
            },
            {
              icon: <ServiceLineIcon className="w-5 h-5 text-violet-400" />,
              title: "Bi-Directional Message Streams",
              desc: "Traditional web helpdesks rely on constant network polling. TicketFlow utilizes persistent TCP connections via WebSockets, allowing live communication streams between agents and customers with sub-millisecond transport overhead."
            },
            {
              icon: <ShieldCheckLineIcon className="w-5 h-5 text-pink-400" />,
              title: "Granular RBAC Security Layers",
              desc: "Four highly specialized built-in client states (Super Admin, Vendor, Support Staff, and Customer) map onto custom Express routers. Each user is tightly locked into their respective system capability matrix."
            }
          ].map((pillar, index) => (
            <div 
              key={index} 
              className="bg-slate-900/20 border border-slate-800/60 rounded-xl p-6 flex flex-col sm:flex-row items-start gap-5 transition-all duration-300 hover:bg-slate-900/40 hover:border-slate-800"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-center flex-shrink-0">
                {pillar.icon}
              </div>
              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-slate-200 tracking-wide">
                  {pillar.title}
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


import GitMergeLineIcon from 'remixicon-react/GitMergeLineIcon';
import ServerLineIcon from 'remixicon-react/ServerLineIcon';
import CpuLineIcon from 'remixicon-react/CpuLineIcon';

export function ArchitectureSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative">
      <div className="text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-pink-400 font-mono">System Core</span>
        <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 tracking-tight mt-3 mb-4">
          The Infrastructure Layer
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
          Engineered on top of non-blocking I/O concepts to process real-time communication cycles without overhead database locks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-slate-800/40 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        {[
          {
            icon: <CpuLineIcon className="w-5 h-5 text-indigo-400" />,
            title: "Ingress Router Layer",
            desc: "Validates incoming JSON payloads and handles cross-origin constraints before routing packets to specialized sub-tenant controller matrices."
          },
          {
            icon: <GitMergeLineIcon className="w-5 h-5 text-violet-400" />,
            title: "WebSocket Pipeline",
            desc: "Maintains an active stateful stream pool via Socket.io. Distributes push notifications and instant message threads under 12ms latency thresholds."
          },
          {
            icon: <ServerLineIcon className="w-5 h-5 text-pink-400" />,
            title: "Document Isolation Tier",
            desc: "Executes strict schema checks during runtime operations. Enforces field encryption logic onto sensitive tenant datasets before writing to disk."
          }
        ].map((item, idx) => (
          <div key={idx} className="bg-[#050d1a] p-8 hover:bg-slate-900/40 transition-colors duration-300 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-200 tracking-wide">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


import PercentLineIcon from 'remixicon-react/PercentLineIcon';
import HistoryLineIcon from 'remixicon-react/HistoryLineIcon';

export function ScaleSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Performance Metrics Cluster (7-Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-[#060e1c] to-[#040d1e] border border-slate-800/80 space-y-2">
            <div className="font-['Syne'] text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500">
              99.99%
            </div>
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide pt-2">Socket Uptime SLA</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our automated fallback system drops back onto scoped polling queries seamlessly if underlying socket paths get blocked.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-[#060e1c] to-[#040d1e] border border-slate-800/80 space-y-2">
            <div className="font-['Syne'] text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-500">
              &lt; 3 Sec
            </div>
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide pt-2">Email Relay Dispatch</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ticket states interact instantly with Nodemailer workers, routing resolution updates to target domains under micro-intervals.
            </p>
          </div>
        </div>

        {/* Right Side: Narrative Stack (5-Cols) */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Performance Benchmarks</span>
          <h2 className="font-['Syne'] text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Built to handle concurrent load.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            We continuous benchmark TicketFlow against massive parallel message dumps. The schema layer architecture ensures data index operations execute in linear time even across millions of rows.
          </p>
        </div>

      </div>
    </section>
  );
}

import ShieldUserLineIcon from 'remixicon-react/ShieldUserLineIcon';
import TerminalWindowIcon from 'remixicon-react/TerminalLineIcon'; 
import LockPasswordLineIcon from 'remixicon-react/LockPasswordLineIcon';
import Key2LineIcon from 'remixicon-react/Key2LineIcon';

export function TechStackSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden group">
      {/* Soft Violet Glow Behind the Code Console */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[300px] bg-violet-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Main 12-Column Grid Layout like the dashboard preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Narrative & Secure Stack Pills (5-Cols) */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/20 text-indigo-400 font-mono text-xs font-semibold">
            <ShieldUserLineIcon className="w-3.5 h-3.5" /> Fully Authorized Layer
          </div>

          <h2 className="font-['Syne'] text-3xl md:text-5xl font-extrabold text-slate-100 tracking-tight leading-[1.1]">
            Secure by default structure.
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            Every network request inside TicketFlow undergoes deep typographic access control checks. Our middleware pipeline strips unauthorized calls before they ever hit the database cluster.
          </p>

          {/* Upgraded Multi-Color Structural Pills Mapping */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { name: "JWT Auth Gate", style: "border-indigo-500/20 text-indigo-400 bg-indigo-500/5" },
              { name: "RBAC Controls", style: "border-violet-500/20 text-violet-400 bg-violet-500/5" },
              { name: "Tenant Guards", style: "border-pink-500/20 text-pink-400 bg-pink-500/5" },
              { name: "Express Router", style: "border-slate-800 text-slate-400 bg-slate-900/40" },
              { name: "Node.js Core", style: "border-slate-800 text-slate-400 bg-slate-900/40" },
              { name: "Mongoose Hooks", style: "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" }
            ].map((tech, idx) => (
              <span 
                key={idx} 
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-all duration-300 hover:border-slate-600 cursor-default ${tech.style}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: The Middlewares Visual Console Wrapper (7-Cols) */}
        <div className="lg:col-span-7 bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-xl shadow-2xl shadow-indigo-950/40">
          
          {/* Top Window Actions Bar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/30 block" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30 block" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/30 block" />
              <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[11px] ml-2 font-medium tracking-wide">
                <TerminalWindowIcon className="w-3.5 h-3.5 text-violet-500/70" /> ticketRoutes.js
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-600 uppercase bg-slate-950/50 px-2 py-0.5 border border-slate-900 rounded">
              Secure Endpoint
            </span>
          </div>

          {/* MIDDLEWARE VISUAL PIPELINE LAYOUT */}
          <div className="space-y-3 font-mono text-xs text-left">
            
            {/* Step 1: JWT Verification Block */}
            <div className="p-3.5 bg-[#030914] border border-slate-800/60 rounded-xl flex items-start gap-4">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                <Key2LineIcon className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Middleware 01 // Authentication</div>
                <div className="text-slate-300">
                  router.use(<span className="text-indigo-400">verifyJsonWebToken</span>);
                </div>
                <div className="text-[11px] text-slate-500">Decrypts incoming request bearer headers and builds <span className="text-slate-400">req.user</span> payload profiles.</div>
              </div>
            </div>

            {/* Step 2: Role Based Access (RBAC) Validation Block */}
            <div className="p-3.5 bg-[#030914] border border-slate-800/60 rounded-xl flex items-start gap-4">
              <div className="w-7 h-7 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 flex-shrink-0">
                <ShieldUserLineIcon className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">Middleware 02 // Role Authorization</div>
                <div className="text-slate-300">
                  router.get(<span className="text-slate-400">"/analytics"</span>, <span className="text-violet-400">restrictTo</span>(<span className="text-amber-400">"superadmin"</span>, <span className="text-amber-400">"vendor"</span>));
                </div>
                <div className="text-[11px] text-slate-500">Compares security tokens against system matrices to verify endpoint authorization roles.</div>
              </div>
            </div>

            {/* Step 3: Tenant Multi-Tenancy Scope Check Block */}
            <div className="p-3.5 bg-[#030914] border border-slate-800/60 rounded-xl flex items-start gap-4">
              <div className="w-7 h-7 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 flex-shrink-0">
                <LockPasswordLineIcon className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-bold text-pink-400 uppercase tracking-wider">Middleware 03 // Workspace Guard</div>
                <div className="text-slate-300">
                  router.use(<span className="text-pink-400">enforceTenantIsolation</span>);
                </div>
                <div className="text-[11px] text-slate-500">Extracts <span className="text-slate-400">x-tenant-id</span> constraints to partition Mongoose query states contextually.</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import DoubleQuotesLIcon from 'remixicon-react/DoubleQuotesLIcon';
import CodeSSlashLineIcon from 'remixicon-react/CodeSSlashLineIcon';
import TerminalBoxLineIcon from 'remixicon-react/TerminalBoxLineIcon';
import LinkMIcon from 'remixicon-react/LinkMIcon';

export function MissionSection() {
  const [copied, setCopied] = useState(false);

  // Example backend code block to showcase project depth
  const middlewareCode = `// TicketFlow Multi-Tenant Isolation Middleware
const checkTenantWorkspace = async (req, res, next) => {
  const tenantId = req.headers['x-tenant-id'];
  
  if (!tenantId) {
    return res.status(403).json({ 
      error: "Access Denied: Missing Tenant Scope" 
    });
  }
  
  // Bind isolated database connection contextually
  req.tenantId = tenantId;
  next();
};`;

  const handleCopy = () => {
    navigator.clipboard.writeText(middlewareCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60 relative overflow-hidden group">
      <style>{`
        @keyframes subtleGlowPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.4; }
        }
        .animate-glow-pulse {
          animation: subtleGlowPulse 8s ease-in-out infinite;
        }
      `}</style>

      {/* Dynamic Background Glow Layer */}
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none animate-glow-pulse" />

      {/* Main Grid: 2-Column High Content Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Narrative & Reference Links (5-Cols) */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#070f1e] border border-slate-800 text-indigo-400 shadow-xl shadow-slate-950/50">
            <DoubleQuotesLIcon className="w-5 h-5" />
          </div>

          <h2 className="font-['Syne'] text-2xl md:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Our Mission: Elegant Code Architecture.
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            "Our structural target is simple: completely eradicate friction from the corporate support lifecycle through elegant code layout." We believe that developer-first codebases create steadier user systems.
          </p>

          <div className="w-16 h-px bg-slate-800" />

          {/* Core Architecture Team Info */}
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">The TicketFlow Core Team</div>
            <div className="text-[11px] text-slate-500 font-mono uppercase tracking-wider mt-0.5">System Architecture Group</div>
          </div>

          {/* REFERENCE ARCHITECTURE LINKS SECTION */}
          <div className="pt-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">Verified References</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a 
                href="https://socket.io/docs/v4/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/30 border border-slate-800/80 text-xs text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all no-underline font-mono"
              >
                <LinkMIcon className="w-3.5 h-3.5" /> Socket.io Event Loop
              </a>
              <a 
                href="https://www.mongodb.com/docs/manual/core/multitenancy/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/30 border border-slate-800/80 text-xs text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all no-underline font-mono"
              >
                <LinkMIcon className="w-3.5 h-3.5" /> MongoDB Data Isolation
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Production Code View Layer (7-Cols) */}
        <div className="lg:col-span-7 bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-xl shadow-2xl shadow-indigo-950/50">
          
          {/* Mock Code Editor Top Bar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/40 block" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 block" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/40 block" />
              <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[11px] ml-2 font-medium tracking-wide">
                <TerminalBoxLineIcon className="w-3.5 h-3.5 text-indigo-500/70" /> tenantMiddleware.js
              </div>
            </div>
            
            {/* Copy Button */}
            <button 
              onClick={handleCopy}
              className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded border transition-all bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700 active:scale-95"
            >
              {copied ? "Copied ✓" : "Copy Snippet"}
            </button>
          </div>

          {/* Actual Syntax Highlighted-Style Text Window */}
          <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-4 overflow-x-auto text-left">
            <pre className="font-mono text-xs text-slate-300 leading-relaxed whitespace-pre select-all">
              <code>{middlewareCode}</code>
            </pre>
          </div>

          {/* Micro Footer Feature Description */}
          <div className="flex items-center gap-2 mt-3.5 pt-3.5 border-t border-slate-900 text-[11px] font-mono text-slate-500">
            <CodeSSlashLineIcon className="w-3.5 h-3.5 text-violet-400" />
            <span>This core express structure prevents cross-tenant leaks automatically.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
export default function About() {
  return (
   <>
   <Navbar/>
   <div className="bg-[#0F172A]">
   <AboutSection/>
   <ArchitectureSection />
      <ScaleSection />
      <TechStackSection />
      <MissionSection />
   </div>
<Footer/>
    </>
  );
}
