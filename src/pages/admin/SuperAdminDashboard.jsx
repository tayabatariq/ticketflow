import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getAllVendors } from "../../services/vendorService.js";
import { getAllTickets } from "../../services/ticketService.js";
import { getAllUsers } from "../../services/userService.js";

import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

import Store2LineIcon from 'remixicon-react/Store2LineIcon';
import UserSettingsLineIcon from 'remixicon-react/UserSettingsLineIcon';
import Ticket2LineIcon from 'remixicon-react/Ticket2LineIcon';
import ArrowRightSLineIcon from 'remixicon-react/ArrowRightSLineIcon';
import TeamLineIcon from 'remixicon-react/TeamLineIcon';
import User3LineIcon from 'remixicon-react/User3LineIcon';

// ── helpers ──────────────────────────────────────────────────────────────────

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/** Group tickets by month → last 6 months area-chart data */
function buildMonthlyData(tickets) {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const label = MONTHS[d.getMonth()];
    const month = d.getMonth();
    const year  = d.getFullYear();
    const inMonth = (t) => {
      const td = new Date(t.createdAt);
      return td.getMonth() === month && td.getFullYear() === year;
    };
    return {
      month: label,
      Open:       tickets.filter(t => t.status === "open"       && inMonth(t)).length,
      InProgress: tickets.filter(t => t.status === "inprogress" && inMonth(t)).length,
      Closed:     tickets.filter(t => t.status === "closed"     && inMonth(t)).length,
    };
  });
}

/** Group vendors by month → last 6 months */
function buildVendorGrowth(vendors) {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const label = MONTHS[d.getMonth()];
    const month = d.getMonth();
    const year  = d.getFullYear();
    const count = vendors.filter(v => {
      const vd = new Date(v.createdAt);
      return vd.getMonth() === month && vd.getFullYear() === year;
    }).length;
    return { month: label, Vendors: count };
  });
}

// ── custom tooltip ────────────────────────────────────────────────────────────
const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#050d1a] border border-slate-800 rounded-xl p-3 shadow-2xl text-xs">
      <p className="text-slate-400 font-mono mb-2 uppercase tracking-widest">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-300 font-medium">{p.name}:</span>
          <span className="text-slate-100 font-bold">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

// ── component ─────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [vendors, setVendors]   = useState([]);
  const [tickets, setTickets]   = useState([]);
  const [users,   setUsers]     = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vendorRes, ticketRes, userRes] = await Promise.all([
          getAllVendors(), getAllTickets(), getAllUsers(),
        ]);
        setVendors(vendorRes.data.vendors);
        setTickets(ticketRes.data.tickets);
        setUsers(userRes.data.users);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const staff           = users.filter(u => u.role === "staff");
  const customers       = users.filter(u => u.role === "customer");
  const pendingVendors  = vendors.filter(v => !v.isApproved);
  const openTickets     = tickets.filter(t => t.status === "open");
  const inprogressTickets = tickets.filter(t => t.status === "inprogress");
  const closedTickets   = tickets.filter(t => t.status === "closed");
  const resolveRate     = tickets.length > 0
    ? Math.round((closedTickets.length / tickets.length) * 100) : 0;

  // chart data
  const monthlyData  = buildMonthlyData(tickets);
  const vendorGrowth = buildVendorGrowth(vendors);

  const pieData = [
    { name: "Open",        value: openTickets.length,        color: "#eab308" },
    { name: "In Progress", value: inprogressTickets.length,  color: "#6366f1" },
    { name: "Closed",      value: closedTickets.length,      color: "#10b981" },
  ];

  const priorityData = [
    { name: "High",   value: tickets.filter(t => t.priority === "high").length,   color: "#ef4444" },
    { name: "Medium", value: tickets.filter(t => t.priority === "medium").length, color: "#f97316" },
    { name: "Low",    value: tickets.filter(t => t.priority === "low").length,    color: "#3b82f6" },
  ];

  const radialData = [
    { name: "Resolved", value: resolveRate,       fill: "#10b981" },
    { name: "Remaining",value: 100 - resolveRate, fill: "#1e293b" },
  ];

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </Layout>
  );

  return (
    <Layout>

      {/* ── Header ── */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Super Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">A comprehensive overview of the platform</p>
      </div>

      {/* ── Pending Alert ── */}
      {pendingVendors.length > 0 && (
        <Link to="/admin/vendors">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6 flex items-center justify-between hover:bg-yellow-100 transition">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-semibold text-yellow-800">
                  {pendingVendors.length} Vendor{pendingVendors.length > 1 ? "s" : ""} Waiting For Approval
                </p>
                <p className="text-yellow-600 text-sm">Click here to approve</p>
              </div>
            </div>
            <span className="text-yellow-600 font-medium text-sm">View →</span>
          </div>
        </Link>
      )}

      {/* ── Main Stats ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

        <Link to="/admin/vendors" className="block no-underline group">
          <div className="bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-xl shadow-lg hover:border-indigo-500/30 hover:bg-[#060f1f] transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                <Store2LineIcon className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono font-bold text-indigo-400 bg-indigo-500/5 border border-indigo-500/20 px-2 py-0.5 rounded-lg uppercase tracking-wide">
                +{vendors.filter(v => Date.now() - new Date(v.createdAt).getTime() < 7*24*60*60*1000).length} This Week
              </span>
            </div>
            <p className="text-3xl font-bold text-slate-100 tracking-tight" style={{fontFamily:"'Syne',sans-serif"}}>{vendors.length}</p>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-wider mt-1">Total Vendors</p>
          </div>
        </Link>

        <Link to="/admin/staff" className="block no-underline group">
          <div className="bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-xl shadow-lg hover:border-violet-500/30 hover:bg-[#060f1f] transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-violet-500/10 border border-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                <TeamLineIcon className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono font-bold text-violet-400 bg-violet-500/5 border border-violet-500/20 px-2 py-0.5 rounded-lg uppercase tracking-wide">Active</span>
            </div>
            <p className="text-3xl font-bold text-slate-100 tracking-tight" style={{fontFamily:"'Syne',sans-serif"}}>{staff.length}</p>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-wider mt-1">Total Staff</p>
          </div>
        </Link>

        <Link to="/admin/customers" className="block no-underline group">
          <div className="bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-xl shadow-lg hover:border-pink-500/20 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-pink-500/10 border border-pink-500/20 rounded-xl flex items-center justify-center text-pink-400">
                <User3LineIcon className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono font-bold text-pink-400 bg-pink-500/5 border border-pink-500/20 px-2 py-0.5 rounded-lg uppercase tracking-wide">Registered</span>
            </div>
            <p className="text-3xl font-bold text-slate-100 tracking-tight" style={{fontFamily:"'Syne',sans-serif"}}>{customers.length}</p>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-wider mt-1">Total Customers</p>
          </div>
        </Link>

        <Link to="/tickets" className="block no-underline group">
          <div className="bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-xl shadow-lg hover:border-emerald-500/30 hover:bg-[#060f1f] transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                <Ticket2LineIcon className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 px-2 py-0.5 rounded-lg uppercase tracking-wide">Total Logs</span>
            </div>
            <p className="text-3xl font-bold text-slate-100 tracking-tight" style={{fontFamily:"'Syne',sans-serif"}}>{tickets.length}</p>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-wider mt-1">Total Tickets</p>
          </div>
        </Link>
      </div>

      {/* ── Ticket Breakdown + Quick Actions (original) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Ticket Breakdown</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100">
              <p className="text-2xl font-bold text-yellow-600">{openTickets.length}</p>
              <p className="text-yellow-600 text-xs font-medium mt-1">🟡 Open</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-2xl font-bold text-blue-600">{inprogressTickets.length}</p>
              <p className="text-blue-600 text-xs font-medium mt-1">🔵 In Progress</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
              <p className="text-2xl font-bold text-green-600">{closedTickets.length}</p>
              <p className="text-green-600 text-xs font-medium mt-1">🟢 Closed</p>
            </div>
          </div>
          <div className="mt-5">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Resolution Progress</span>
              <span className="font-semibold text-gray-700">{resolveRate}% resolved</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${resolveRate}%` }} />
            </div>
          </div>
        </div>

        <div className="bg-[#050d1a]/90 border border-slate-800/90 rounded-2xl p-6 backdrop-blur-xl shadow-xl shadow-slate-950/40">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
            <h2 className="text-sm font-bold text-slate-200 tracking-wide uppercase" style={{fontFamily:"'Syne',sans-serif"}}>Quick Actions</h2>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-md shadow-indigo-500/50" />
          </div>
          <div className="space-y-2.5">
            {[
              { to:"/admin/vendors", icon:<Store2LineIcon className="w-4 h-4"/>, color:"indigo", title:"Manage Vendors",   sub:"Add, edit, authorize accounts" },
              { to:"/admin/staff",   icon:<UserSettingsLineIcon className="w-4 h-4"/>, color:"violet", title:"Manage Staff", sub:"Onboard agents, assign permissions" },
              { to:"/tickets",       icon:<Ticket2LineIcon className="w-4 h-4"/>, color:"emerald", title:"View All Tickets", sub:"Monitor server support volume" },
            ].map(a => (
              <Link key={a.to} to={a.to} className="block no-underline group">
                <div className={`flex items-center justify-between p-3 rounded-xl bg-[#030914]/40 border border-slate-900 hover:border-${a.color}-500/20 hover:bg-[#060f1f] transition-all duration-200`}>
                  <div className="flex items-center gap-3.5">
                    <div className={`w-9 h-9 bg-${a.color}-500/10 border border-${a.color}-500/20 rounded-lg flex items-center justify-center text-${a.color}-400 group-hover:bg-${a.color}-500/20 transition-colors`}>
                      {a.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-300 group-hover:text-slate-100 transition-colors">{a.title}</p>
                      <p className="text-[11px] text-slate-500">{a.sub}</p>
                    </div>
                  </div>
                  <ArrowRightSLineIcon className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          ██  ANALYTICS & CHARTS SECTION  ██
      ════════════════════════════════════════════════ */}
      <div className="mb-3">
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-800/60" />
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-[3px]">Analytics Overview</span>
          <div className="h-px flex-1 bg-slate-800/60" />
        </div>
      </div>

      {/* Row 1 — Area chart (wide) + Resolve Radial */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">

        {/* Ticket Volume — 6 month area chart */}
        <div className="lg:col-span-2 bg-[#050d1a]/90 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Ticket Volume</p>
              <h3 className="text-slate-100 font-bold text-base" style={{fontFamily:"'Syne',sans-serif"}}>Last 6 Months Activity</h3>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-yellow-400"><span className="w-2 h-2 rounded-full bg-yellow-400 inline-block"/>Open</span>
              <span className="flex items-center gap-1.5 text-indigo-400"><span className="w-2 h-2 rounded-full bg-indigo-400 inline-block"/>In Progress</span>
              <span className="flex items-center gap-1.5 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"/>Closed</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gOpen"       x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#eab308" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gInProgress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gClosed"     x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="month" tick={{ fill:"#475569", fontSize:11, fontFamily:"monospace" }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:"#475569", fontSize:11, fontFamily:"monospace" }} axisLine={false} tickLine={false} allowDecimals={false}/>
              <Tooltip content={<DarkTooltip />} />
              <Area type="monotone" dataKey="Open"       stroke="#eab308" strokeWidth={2} fill="url(#gOpen)"       dot={false} activeDot={{ r:4, fill:"#eab308" }}/>
              <Area type="monotone" dataKey="InProgress" stroke="#6366f1" strokeWidth={2} fill="url(#gInProgress)" dot={false} activeDot={{ r:4, fill:"#6366f1" }}/>
              <Area type="monotone" dataKey="Closed"     stroke="#10b981" strokeWidth={2} fill="url(#gClosed)"     dot={false} activeDot={{ r:4, fill:"#10b981" }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Resolution Rate — Radial */}
        <div className="bg-[#050d1a]/90 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg flex flex-col">
          <div className="mb-4">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Resolution Rate</p>
            <h3 className="text-slate-100 font-bold text-base" style={{fontFamily:"'Syne',sans-serif"}}>Ticket Completion</h3>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative">
              <ResponsiveContainer width={180} height={180}>
                <RadialBarChart
                  cx="50%" cy="50%"
                  innerRadius="65%" outerRadius="100%"
                  startAngle={90} endAngle={-270}
                  data={[{ name:"Rate", value: resolveRate, fill:"#10b981" }]}
                  barSize={14}
                >
                  <RadialBar background={{ fill:"#1e293b" }} dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
              {/* centre label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-slate-100" style={{fontFamily:"'Syne',sans-serif"}}>{resolveRate}%</span>
                <span className="text-[11px] text-slate-500 font-mono uppercase tracking-widest">resolved</span>
              </div>
            </div>

            <div className="w-full mt-4 space-y-2">
              {[
                { label:"Closed",      val: closedTickets.length,     color:"#10b981" },
                { label:"In Progress", val: inprogressTickets.length, color:"#6366f1" },
                { label:"Open",        val: openTickets.length,       color:"#eab308" },
              ].map(r => (
                <div key={r.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: r.color }}/>
                    <span className="text-slate-400 font-mono">{r.label}</span>
                  </div>
                  <span className="text-slate-200 font-bold">{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 — Bar chart + Pie chart + Priority bars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

        {/* Vendor Growth — bar chart */}
        <div className="bg-[#050d1a]/90 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg">
          <div className="mb-5">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Vendor Growth</p>
            <h3 className="text-slate-100 font-bold text-base" style={{fontFamily:"'Syne',sans-serif"}}>Monthly Registrations</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={vendorGrowth} margin={{ top:0, right:0, left:-20, bottom:0 }} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="month" tick={{ fill:"#475569", fontSize:11, fontFamily:"monospace" }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:"#475569", fontSize:11, fontFamily:"monospace" }} axisLine={false} tickLine={false} allowDecimals={false}/>
              <Tooltip content={<DarkTooltip />} />
              <Bar dataKey="Vendors" radius={[6,6,0,0]}>
                {vendorGrowth.map((_, i) => (
                  <Cell key={i} fill={i === vendorGrowth.length - 1 ? "#6366f1" : "#1e293b"} stroke={i === vendorGrowth.length - 1 ? "#818cf8" : "#334155"} strokeWidth={1}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Ticket Status — Pie */}
        <div className="bg-[#050d1a]/90 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg flex flex-col">
          <div className="mb-4">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Status Split</p>
            <h3 className="text-slate-100 font-bold text-base" style={{fontFamily:"'Syne',sans-serif"}}>Ticket Distribution</h3>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData} cx="50%" cy="50%"
                  innerRadius={50} outerRadius={80}
                  paddingAngle={3} dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} opacity={0.9}/>
                  ))}
                </Pie>
                <Tooltip content={<DarkTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around mt-2">
            {pieData.map(d => (
              <div key={d.name} className="text-center">
                <div className="flex items-center gap-1.5 justify-center mb-1">
                  <span className="w-2 h-2 rounded-full" style={{ background: d.color }}/>
                  <span className="text-[11px] text-slate-500 font-mono">{d.name}</span>
                </div>
                <span className="text-slate-100 font-bold text-sm">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Breakdown — horizontal bars */}
        <div className="bg-[#050d1a]/90 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg flex flex-col">
          <div className="mb-5">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Priority Levels</p>
            <h3 className="text-slate-100 font-bold text-base" style={{fontFamily:"'Syne',sans-serif"}}>Ticket Urgency</h3>
          </div>
          <div className="flex-1 space-y-5 justify-center flex flex-col">
            {priorityData.map(p => {
              const pct = tickets.length > 0 ? Math.round((p.value / tickets.length) * 100) : 0;
              return (
                <div key={p.name}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ background: p.color }}/>
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-200 font-bold text-sm">{p.value}</span>
                      <span className="text-slate-600 text-[11px] font-mono">({pct}%)</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width:`${pct}%`, background: p.color, opacity: 0.85 }}
                    />
                  </div>
                </div>
              );
            })}

            {/* Platform health score */}
            <div className="mt-4 pt-4 border-t border-slate-800/60">
              <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mb-3">Platform Health</p>
              <div className="flex items-end gap-3">
                <span className="text-4xl font-black text-emerald-400" style={{fontFamily:"'Syne',sans-serif"}}>
                  {resolveRate >= 70 ? "A" : resolveRate >= 50 ? "B" : resolveRate >= 30 ? "C" : "D"}
                </span>
                <div>
                  <p className="text-slate-200 text-sm font-semibold">
                    {resolveRate >= 70 ? "Excellent" : resolveRate >= 50 ? "Good" : resolveRate >= 30 ? "Fair" : "Needs Attention"}
                  </p>
                  <p className="text-slate-500 text-[11px]">Based on resolution rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ════════════ END ANALYTICS SECTION ════════════ */}

      {/* ── Recent Vendors + Recent Tickets (original) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-800">Recent Vendors</h2>
            <Link to="/admin/vendors" className="text-indigo-600 text-sm hover:underline">View All →</Link>
          </div>
          <div className="space-y-3">
            {vendors.slice(0, 4).map(vendor => (
              <div key={vendor._id} className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-bold text-sm">{vendor.companyName.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{vendor.companyName}</p>
                  <p className="text-xs text-gray-400 truncate">{vendor.email}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${vendor.isApproved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {vendor.isApproved ? "✓ Approved" : "⏳ Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-800">Recent Tickets</h2>
            <Link to="/tickets" className="text-indigo-600 text-sm hover:underline">View All →</Link>
          </div>
          <div className="space-y-3">
            {tickets.slice(0, 4).map(ticket => (
              <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                <div className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-xl transition">
                  <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${ticket.status === "open" ? "bg-yellow-400" : ticket.status === "inprogress" ? "bg-blue-400" : "bg-green-400"}`}/>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                    <p className="text-xs text-gray-400">{ticket.customerId?.name} • {ticket.vendorId?.companyName}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${ticket.priority === "high" ? "bg-red-100 text-red-600" : ticket.priority === "medium" ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-500"}`}>
                    {ticket.priority}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

    </Layout>
  );
};

export default Dashboard;
