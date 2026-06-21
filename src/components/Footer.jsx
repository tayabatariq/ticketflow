import { Link } from "react-router-dom";
import TwitterLineIcon from 'remixicon-react/TwitterLineIcon';
import GithubLineIcon from 'remixicon-react/GithubLineIcon';
import LinkedinBoxLineIcon from 'remixicon-react/LinkedinBoxLineIcon';
import RadioButtonLineIcon from 'remixicon-react/RadioButtonLineIcon';
import SendPlane2LineIcon from 'remixicon-react/SendPlane2LineIcon';

export default function Footer() {
  return (
    <footer className="bg-[#030914] border-t border-slate-800/80 pt-20 pb-8 px-6 relative overflow-hidden">
      {/* Structural Subtle Glow for Aesthetic Depth */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* UPPER GRID SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-800/60">
          
          {/* Column 1: Brand & Identity (4-Cols) */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-2.5 text-decoration-none group">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-sm tracking-tighter">
                TF
              </div>
              <span className="text-lg font-bold text-slate-100 font-['Syne'] tracking-tight">
                Ticket<span className="text-indigo-400">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The next-generation multi-vendor support framework. Secure tenant isolation, instantaneous live socket pipelines, and role-bound operational control.
            </p>
            {/* Social Media Link Array */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: <TwitterLineIcon className="w-4 h-4" />, url: "#" },
                { icon: <GithubLineIcon className="w-4 h-4" />, url: "#" },
                { icon: <LinkedinBoxLineIcon className="w-4 h-4" />, url: "#" }
              ].map((soc, idx) => (
                <a 
                  key={idx} 
                  href={soc.url} 
                  className="w-8 h-8 rounded-lg border border-slate-800 bg-slate-950/40 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all duration-200"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Synchronized Navigation Clusters (4-Cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            {/* Product Matrix Cluster */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Platform</h4>
              <ul className="space-y-2.5 list-none p-0 m-0">
                <li><a href="/features" className="text-sm text-slate-400 hover:text-slate-100 transition-colors no-underline">Features</a></li>
                <li><Link to="/services" className="text-sm text-slate-400 hover:text-slate-100 transition-colors no-underline">Services</Link></li>
                <li><Link to="/about" className="text-sm text-slate-400 hover:text-slate-100 transition-colors no-underline">About Us</Link></li>
                <li><Link to="/contact" className="text-sm text-slate-400 hover:text-slate-100 transition-colors no-underline">Contact</Link></li>
              </ul>
            </div>

            {/* Role Gateway Cluster */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Gateways</h4>
              <ul className="space-y-2.5 list-none p-0 m-0">
                <li><Link to="/login" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors no-underline">Portal Sign In</Link></li>
                <li><Link to="/register" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors no-underline">Vendor Registration</Link></li>
                <li><span className="text-sm text-slate-600 cursor-not-allowed">API Documentation</span></li>
                <li><span className="text-sm text-slate-600 cursor-not-allowed">System Mirror</span></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Modern System Operational Pulse (4-Cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Stay Updated</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Subscribe to operational updates, structural patches, and security logs.
            </p>
            {/* Interactive Single-Field Input Form */}
            <div className="flex items-center gap-2 bg-[#050d1a] border border-slate-800 rounded-lg p-1.5 focus-within:border-indigo-500/40 transition-all">
              <input 
                type="email" 
                placeholder="developer@company.com" 
                className="bg-transparent border-none text-xs text-slate-200 placeholder-slate-600 px-3 py-1.5 w-full focus:outline-none"
              />
              <button className="w-8 h-8 rounded-md bg-indigo-600 flex items-center justify-center text-white flex-shrink-0 hover:bg-indigo-500 transition-colors">
                <SendPlane2LineIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM EXECUTIVE ROW */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8 text-xs font-normal">
          {/* Copyright Notice */}
          <div className="text-slate-500 tracking-wide order-2 sm:order-1">
            &copy; {new Date().getFullYear()} TicketFlow Framework. Engineering data layers safely.
          </div>

          {/* System Operations Badge Dashboard Link */}
          <div className="order-1 sm:order-2 flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 font-medium tracking-wide">
              <RadioButtonLineIcon className="w-3 h-3 animate-pulse" /> All Backend Services Operational
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}