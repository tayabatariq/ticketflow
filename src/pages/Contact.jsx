import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { useState } from 'react';
import MailSendLineIcon from 'remixicon-react/MailSendLineIcon';
import MapPin2LineIcon from 'remixicon-react/MapPin2LineIcon';
import CustomerService2LineIcon from 'remixicon-react/CustomerService2LineIcon';
import TerminalBoxLineIcon from 'remixicon-react/TerminalBoxLineIcon';
import SendPlane2LineIcon from 'remixicon-react/SendPlane2LineIcon';
// ─── DATA ────────────────────────────────────────────────────────────────────


// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Contact() {


      const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ success: null, message: 'Processing telemetry packet...' });

    try {
      // replace with your real backend endpoint domain
      const response = await fetch('https://ticketflow-backend-one.vercel.app/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (response.ok) {
        setStatus({ success: true, message: 'Message encrypted & dispatched successfully ✓' });
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        setStatus({ success: false, message: data.error || 'Pipeline delivery failed.' });
      }
    } catch (err) {
      setStatus({ success: false, message: 'Server unreachable. Check network sockets.' });
    }
  };
  return (
   <>
   <Navbar/>
     <div className="min-h-screen bg-[#040d1e] text-slate-200">
      
      {/* ── SECTION 1: CINEMATIC TYPOGRAPHIC HEADER ── */}
      <section className="pt-24 pb-16 px-6 max-w-4xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
        <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-400">
          Inbound Gateways
        </span>
        <h1 className="font-['Syne'] text-4xl md:text-6xl font-extrabold text-slate-100 tracking-tight mt-3 mb-4">
          Connect with Core.
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Have an architecture query, vendor onboarding issue, or system security disclosure? Open a communication thread directly with our engineering grid.
        </p>
      </section>

      {/* ── SECTION 2: ASYMMETRIC 2-COLUMN SPLIT CONTACT FORM ── */}
      <section className="py-12 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Side Info Blocks (5-Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="bg-[#060e1c] border border-slate-800/90 rounded-2xl p-8 space-y-6">
            <h3 className="font-['Syne'] text-xl font-bold text-slate-100 tracking-wide">
              Direct Channels
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start p-3 bg-slate-950/40 rounded-xl border border-slate-900">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <MailSendLineIcon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-500 tracking-wider">Secure Email</h4>
                  <p className="text-sm text-slate-300 font-medium">ticketflow12@gmail.com
</p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-3 bg-slate-950/40 rounded-xl border border-slate-900">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 flex-shrink-0">
                  <CustomerService2LineIcon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-500 tracking-wider">Vendor Hotline</h4>
                  <p className="text-sm text-slate-300 font-medium">+92 (32) 95907142 </p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Telemetry Node Mockup */}
          <div className="bg-[#050d1a] border border-slate-800/80 rounded-2xl p-6 font-mono text-xs text-left space-y-3">
            <div className="flex items-center gap-1.5 text-slate-500 border-b border-slate-800/60 pb-2 mb-1">
              <TerminalBoxLineIcon className="w-3.5 h-3.5 text-pink-500/80" /> console_listener.log
            </div>
            <div className="text-slate-400">&gt; Status: <span className="text-emerald-400 font-bold">READY_TO_RECEIVE</span></div>
            <div className="text-slate-500">&gt; Encryption: SSL_TLS_AES_256_BIT</div>
            <div className="text-slate-500">&gt; Target Routing: Core Dev Ops Array</div>
          </div>
        </div>

        {/* Right Side: The Interactive Glass Form (7-Cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-[#050d1a]/80 border border-slate-800/90 rounded-2xl p-8 backdrop-blur-xl space-y-5 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-500">Your Identity</label>
              <input 
                type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="e.g. Alex"
                className="w-full bg-[#030914] border border-slate-800 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500/40 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-500">Network Address</label>
              <input 
                type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="alex@company.com"
                className="w-full bg-[#030914] border border-slate-800 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500/40 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500">Company Name (Optional)</label>
            <input 
              type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Apex Corporation Ltd"
              className="w-full bg-[#030914] border border-slate-800 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500/40 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500">Message Schema Description</label>
            <textarea 
              name="message" required rows={4} value={formData.message} onChange={handleChange} placeholder="Describe system details or support specifications..."
              className="w-full bg-[#030914] border border-slate-800 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500/40 transition-all resize-none"
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm transition-all duration-200 shadow-xl shadow-indigo-950/40 flex items-center justify-center gap-2"
          >
            <SendPlane2LineIcon className="w-4 h-4" /> Dispatch Transmission
          </button>

          {/* Feedback Status Alert Banner */}
          {status.message && (
            <div className={`mt-4 p-3 rounded-lg border text-xs font-mono tracking-wide ${
              status.success === true ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' :
              status.success === false ? 'bg-rose-500/5 border-rose-500/20 text-rose-400' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}>
              {status.status === null && <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-ping mr-2" />}
              {status.message}
            </div>
          )}
        </form>
      </section>

      {/* ── SECTION 3: TECH MATRIX GEOLOCATION MOCKUP (4-Cols Panel) ── */}
      <section className="py-20 px-6 max-w-5xl mx-auto border-t border-slate-800/60 text-center">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400">System Headquarters</span>
        <h2 className="font-['Syne'] text-2xl md:text-4xl font-extrabold text-slate-100 mt-2 mb-8">Operational Node Nodes</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { location: "Lahore Hub", details: "Core Engineering Array // Software Lab", ip: "192.168.10.1" },
            { location: "Manchester Node", details: "Client Strategy Cluster // UK Relations", ip: "10.0.4.12" },
            { location: "London Mirror", details: "Enterprise Compliance Layer // Edge Proxy", ip: "172.16.5.9" }
          ].map((node, i) => (
            <div key={i} className="p-5 bg-slate-900/30 border border-slate-800/80 rounded-xl text-left space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
                <MapPin2LineIcon className="w-4 h-4 text-pink-500" /> {node.location}
              </div>
              <p className="text-xs text-slate-500 leading-normal">{node.details}</p>
              <div className="text-[10px] font-mono font-bold text-indigo-400/70 pt-1 border-t border-slate-900/60">Node_IP: {node.ip}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 4: GLOBAL FOOTER COMPONENT ── */}
    </div>
<Footer/>
    </>
  );
}
