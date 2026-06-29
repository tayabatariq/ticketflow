import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getAllVendors } from "../../services/vendorService.js";
import { getAllTickets } from "../../services/ticketService.js";
import { getAllUsers } from "../../services/userService.js";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Building2, Users, Ticket, UserCheck, TrendingUp,
  AlertCircle, CheckCircle2, Clock, ArrowRight,
  Shield, Bell, Settings, RefreshCw, Download,
  ChevronRight, Activity, BarChart2, PieChart as PieIcon,
  UserCog, Globe, Lock, Mail, Database
} from "lucide-react";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function buildMonthlyData(tickets) {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const month = d.getMonth();
    const year = d.getFullYear();
    const inMonth = (t) => {
      const td = new Date(t.createdAt);
      return td.getMonth() === month && td.getFullYear() === year;
    };
    return {
      month: MONTHS[d.getMonth()],
      Open: tickets.filter(t => t.status === "open" && inMonth(t)).length,
      InProgress: tickets.filter(t => t.status === "inprogress" && inMonth(t)).length,
      Closed: tickets.filter(t => t.status === "closed" && inMonth(t)).length,
    };
  });
}

function buildVendorGrowth(vendors) {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const month = d.getMonth();
    const year = d.getFullYear();
    return {
      month: MONTHS[d.getMonth()],
      Vendors: vendors.filter(v => {
        const vd = new Date(v.createdAt);
        return vd.getMonth() === month && vd.getFullYear() === year;
      }).length,
    };
  });
}

const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-2xl text-xs">
      <p className="text-slate-400 font-medium mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-300">{p.name}:</span>
          <span className="text-white font-bold">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const StatCard = ({ to, icon: Icon, color, count, label, badge, badgeColor }) => (
  <Link to={to} className="block group">
    <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-${color}-500/40 hover:bg-slate-800/80 transition-all duration-300`}>
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className={`w-9 h-9 sm:w-10 sm:h-10 bg-${color}-500/10 border border-${color}-500/20 rounded-xl flex items-center justify-center group-hover:bg-${color}-500/20 transition-colors`}>
          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 text-${color}-400`} />
        </div>
        <span className={`text-xs font-medium text-${badgeColor || color}-400 bg-${badgeColor || color}-500/10 border border-${badgeColor || color}-500/20 px-2 py-0.5 rounded-lg hidden sm:inline`}>
          {badge}
        </span>
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{count}</p>
      <p className="text-slate-500 text-xs uppercase tracking-wider">{label}</p>
    </div>
  </Link>
);

const Dashboard = () => {
  const [vendors, setVendors] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activePanel, setActivePanel] = useState(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const fetchData = async () => {
    try {
      const [vendorRes, ticketRes, userRes] = await Promise.all([
        getAllVendors(), getAllTickets(), getAllUsers(),
      ]);
      setVendors(vendorRes.data.vendors);
      setTickets(ticketRes.data.tickets);
      setUsers(userRes.data.users);
      setLastRefresh(new Date());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const staff = users.filter(u => u.role === "staff");
  const customers = users.filter(u => u.role === "customer");
  const pendingVendors = vendors.filter(v => !v.isApproved);
  const openTickets = tickets.filter(t => t.status === "open");
  const inprogressTickets = tickets.filter(t => t.status === "inprogress");
  const closedTickets = tickets.filter(t => t.status === "closed");
  const resolveRate = tickets.length > 0
    ? Math.round((closedTickets.length / tickets.length) * 100) : 0;
  const highPriority = tickets.filter(t => t.priority === "high").length;

  const monthlyData = buildMonthlyData(tickets);
  const vendorGrowth = buildVendorGrowth(vendors);

  const pieData = [
    { name: "Open", value: openTickets.length, color: "#eab308" },
    { name: "In Progress", value: inprogressTickets.length, color: "#6366f1" },
    { name: "Closed", value: closedTickets.length, color: "#10b981" },
  ];

  const priorityData = [
    { name: "High", value: tickets.filter(t => t.priority === "high").length, color: "#ef4444" },
    { name: "Medium", value: tickets.filter(t => t.priority === "medium").length, color: "#f97316" },
    { name: "Low", value: tickets.filter(t => t.priority === "low").length, color: "#3b82f6" },
  ];

  const rightPanelItems = [
    {
      id: "notifications",
      icon: Bell,
      label: "Notifications",
      desc: `${pendingVendors.length} pending approvals`,
      color: "yellow",
      badge: pendingVendors.length,
    },
    {
      id: "security",
      icon: Shield,
      label: "Security",
      desc: "JWT auth active",
      color: "green",
      badge: null,
    },
    {
      id: "platform",
      icon: Globe,
      label: "Platform Status",
      desc: "All systems operational",
      color: "indigo",
      badge: null,
    },
    {
      id: "database",
      icon: Database,
      label: "Database",
      desc: `${users.length} total users`,
      color: "purple",
      badge: null,
    },
    {
      id: "email",
      icon: Mail,
      label: "Email Service",
      desc: "Nodemailer active",
      color: "blue",
      badge: null,
    },
    {
      id: "access",
      icon: Lock,
      label: "Access Control",
      desc: "4 roles configured",
      color: "orange",
      badge: null,
    },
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Super Admin Dashboard</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-indigo-500/50 px-4 py-2 rounded-xl text-sm font-medium transition-all self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Pending Alert */}
      {pendingVendors.length > 0 && (
        <Link to="/admin/vendors">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6 flex items-center justify-between hover:bg-yellow-100 transition">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0" />
              <div>
                <p className="font-semibold text-yellow-800 text-sm">
                  {pendingVendors.length} Vendor{pendingVendors.length > 1 ? "s" : ""} Waiting for Approval
                </p>
                <p className="text-yellow-600 text-xs">Click to review and approve</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-yellow-600 shrink-0" />
          </div>
        </Link>
      )}

      {/* Main Layout — stacks on mobile, side-by-side on xl */}
      <div className="flex flex-col xl:flex-row gap-6">

        {/* Left — Main Content */}
        <div className="flex-1 min-w-0">

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <StatCard
              to="/admin/vendors"
              icon={Building2}
              color="indigo"
              count={vendors.length}
              label="Total Vendors"
              badge={`+${vendors.filter(v => Date.now() - new Date(v.createdAt).getTime() < 7*24*60*60*1000).length} this week`}
            />
            <StatCard
              to="/admin/staff"
              icon={UserCog}
              color="violet"
              count={staff.length}
              label="Total Staff"
              badge="Active"
            />
            <StatCard
              to="/admin/customers"
              icon={Users}
              color="pink"
              count={customers.length}
              label="Customers"
              badge="Registered"
            />
            <StatCard
              to="/tickets"
              icon={Ticket}
              color="emerald"
              count={tickets.length}
              label="Total Tickets"
              badge="All Time"
            />
          </div>

          {/* Ticket Breakdown + Resolution */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-gray-800">Ticket Breakdown</h2>
                <Activity className="w-4 h-4 text-gray-400" />
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-5">
                <div className="text-center p-3 sm:p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mx-auto mb-1" />
                  <p className="text-xl sm:text-2xl font-bold text-yellow-600">{openTickets.length}</p>
                  <p className="text-yellow-600 text-xs font-medium mt-1">Open</p>
                </div>
                <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 mx-auto mb-1" />
                  <p className="text-xl sm:text-2xl font-bold text-blue-600">{inprogressTickets.length}</p>
                  <p className="text-blue-600 text-xs font-medium mt-1">In Progress</p>
                </div>
                <div className="text-center p-3 sm:p-4 bg-green-50 rounded-xl border border-green-100">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mx-auto mb-1" />
                  <p className="text-xl sm:text-2xl font-bold text-green-600">{closedTickets.length}</p>
                  <p className="text-green-600 text-xs font-medium mt-1">Closed</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Resolution Progress</span>
                  <span className="font-semibold text-gray-700">{resolveRate}% resolved</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="h-2.5 rounded-full transition-all duration-700"
                    style={{
                      width: `${resolveRate}%`,
                      background: resolveRate >= 70
                        ? "#10b981"
                        : resolveRate >= 40
                        ? "#f59e0b"
                        : "#ef4444"
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Radial */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="mb-3">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Resolution Rate</p>
                <h3 className="text-white font-bold">Ticket Completion</h3>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative">
                  <ResponsiveContainer width={160} height={160}>
                    <RadialBarChart
                      cx="50%" cy="50%"
                      innerRadius="65%" outerRadius="100%"
                      startAngle={90} endAngle={-270}
                      data={[{ name: "Rate", value: resolveRate, fill: resolveRate >= 70 ? "#10b981" : resolveRate >= 40 ? "#f59e0b" : "#ef4444" }]}
                      barSize={14}
                    >
                      <RadialBar background={{ fill: "#1e293b" }} dataKey="value" cornerRadius={8} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-3xl font-black text-white">{resolveRate}%</span>
                    <span className="text-xs text-slate-500">resolved</span>
                  </div>
                </div>
                <div className="w-full mt-3 space-y-2">
                  {[
                    { label: "Closed", val: closedTickets.length, color: "#10b981" },
                    { label: "In Progress", val: inprogressTickets.length, color: "#6366f1" },
                    { label: "Open", val: openTickets.length, color: "#eab308" },
                  ].map(r => (
                    <div key={r.label} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                        <span className="text-slate-400">{r.label}</span>
                      </div>
                      <span className="text-slate-200 font-bold">{r.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

            {/* Area Chart */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Ticket Volume</p>
                  <h3 className="text-white font-bold">Last 6 Months</h3>
                </div>
                <BarChart2 className="w-4 h-4 text-slate-600" />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gOpen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gProgress" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gClosed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<DarkTooltip />} />
                  <Area type="monotone" dataKey="Open" stroke="#eab308" strokeWidth={2} fill="url(#gOpen)" dot={false} />
                  <Area type="monotone" dataKey="InProgress" stroke="#6366f1" strokeWidth={2} fill="url(#gProgress)" dot={false} />
                  <Area type="monotone" dataKey="Closed" stroke="#10b981" strokeWidth={2} fill="url(#gClosed)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Status Split</p>
                  <h3 className="text-white font-bold">Distribution</h3>
                </div>
                <PieIcon className="w-4 h-4 text-slate-600" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value" stroke="none">
                      {pieData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} opacity={0.9} />
                      ))}
                    </Pie>
                    <Tooltip content={<DarkTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-around mt-2">
                {pieData.map(d => (
                  <div key={d.name} className="text-center">
                    <div className="flex items-center gap-1 justify-center mb-1">
                      <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                      <span className="text-xs text-slate-500">{d.name}</span>
                    </div>
                    <span className="text-white font-bold text-sm">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Priority + Vendor Growth */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

            {/* Priority */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Priority Levels</p>
                  <h3 className="text-white font-bold">Ticket Urgency</h3>
                </div>
                <div className="flex items-center gap-2">
                  {highPriority > 0 && (
                    <span className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-lg">
                      {highPriority} High
                    </span>
                  )}
                </div>
              </div>
              <div className="space-y-4">
                {priorityData.map(p => {
                  const pct = tickets.length > 0
                    ? Math.round((p.value / tickets.length) * 100)
                    : 0;
                  return (
                    <div key={p.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                          <span className="text-xs text-slate-400">{p.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-200 font-bold text-sm">{p.value}</span>
                          <span className="text-slate-600 text-xs">({pct}%)</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: p.color, opacity: 0.85 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Health Score */}
              <div className="mt-5 pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Platform Health</p>
                <div className="flex items-center gap-3">
                  <span className={`text-4xl font-black ${
                    resolveRate >= 70 ? "text-emerald-400" :
                    resolveRate >= 50 ? "text-yellow-400" :
                    resolveRate >= 30 ? "text-orange-400" : "text-red-400"
                  }`}>
                    {resolveRate >= 70 ? "A" : resolveRate >= 50 ? "B" : resolveRate >= 30 ? "C" : "D"}
                  </span>
                  <div>
                    <p className="text-slate-200 text-sm font-semibold">
                      {resolveRate >= 70 ? "Excellent" : resolveRate >= 50 ? "Good" : resolveRate >= 30 ? "Fair" : "Needs Attention"}
                    </p>
                    <p className="text-slate-500 text-xs">Based on resolution rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vendor Growth Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Vendor Growth</p>
                  <h3 className="text-white font-bold">Monthly Registrations</h3>
                </div>
                <TrendingUp className="w-4 h-4 text-slate-600" />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={vendorGrowth} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<DarkTooltip />} />
                  <Bar dataKey="Vendors" radius={[6, 6, 0, 0]}>
                    {vendorGrowth.map((_, i) => (
                      <Cell
                        key={i}
                        fill={i === vendorGrowth.length - 1 ? "#6366f1" : "#1e293b"}
                        stroke={i === vendorGrowth.length - 1 ? "#818cf8" : "#334155"}
                        strokeWidth={1}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Vendors + Recent Tickets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-gray-800">Recent Vendors</h2>
                <Link to="/admin/vendors" className="text-indigo-600 text-sm hover:underline flex items-center gap-1">
                  View All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {vendors.slice(0, 4).map(vendor => (
                  <Link to={`/admin/vendors/${vendor._id}`} key={vendor._id}>
                    <div className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-xl transition">
                      <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-indigo-600 font-bold text-sm">
                          {vendor.companyName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{vendor.companyName}</p>
                        <p className="text-xs text-gray-400 truncate">{vendor.email}</p>
                      </div>
                      <span className={`text-xs px-2 sm:px-2.5 py-1 rounded-full font-medium shrink-0 ${
                        vendor.isApproved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {vendor.isApproved ? "Approved" : "Pending"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-gray-800">Recent Tickets</h2>
                <Link to="/tickets" className="text-indigo-600 text-sm hover:underline flex items-center gap-1">
                  View All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {tickets.slice(0, 4).map(ticket => (
                  <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                    <div className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-xl transition">
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        ticket.status === "open" ? "bg-yellow-400" :
                        ticket.status === "inprogress" ? "bg-blue-400" : "bg-green-400"
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                        <p className="text-xs text-gray-400 truncate">{ticket.customerId?.name} • {ticket.vendorId?.companyName}</p>
                      </div>
                      <span className={`text-xs px-2 sm:px-2.5 py-1 rounded-full font-medium shrink-0 ${
                        ticket.priority === "high" ? "bg-red-100 text-red-600" :
                        ticket.priority === "medium" ? "bg-orange-100 text-orange-600" :
                        "bg-gray-100 text-gray-500"
                      }`}>
                        {ticket.priority}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel — full width on mobile, fixed sidebar on xl */}
        <div className="w-full xl:w-72 xl:shrink-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">

          {/* System Status */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm">System Status</h3>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-green-400 text-xs">All Systems Go</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
              {rightPanelItems.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-${item.color}-500/30 hover:bg-slate-800 transition cursor-pointer`}
                  onClick={() => setActivePanel(activePanel === item.id ? null : item.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 bg-${item.color}-500/10 border border-${item.color}-500/20 rounded-lg flex items-center justify-center shrink-0`}>
                      <item.icon className={`w-4 h-4 text-${item.color}-400`} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-slate-200 text-xs font-medium">{item.label}</p>
                      <p className="text-slate-500 text-xs truncate">{item.desc}</p>
                    </div>
                  </div>
                  {item.badge > 0 ? (
                    <span className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                      {item.badge}
                    </span>
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <h3 className="text-gray-800 font-semibold text-sm mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { to: "/admin/vendors", icon: Building2, label: "Manage Vendors", color: "indigo" },
                { to: "/admin/staff", icon: UserCog, label: "Manage Staff", color: "violet" },
                { to: "/admin/customers", icon: Users, label: "View Customers", color: "pink" },
                { to: "/tickets", icon: Ticket, label: "All Tickets", color: "emerald" },
                { to: "/profile", icon: Settings, label: "Settings", color: "gray" },
              ].map(item => (
                <Link key={item.to} to={item.to}>
                  <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 transition group">
                    <div className="flex items-center gap-2.5">
                      <item.icon className={`w-4 h-4 text-${item.color}-500`} />
                      <span className="text-gray-700 text-sm group-hover:text-gray-900">{item.label}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Platform Summary */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 text-white">
            <h3 className="font-semibold text-sm mb-3">Platform Summary</h3>
            <div className="space-y-2.5">
              {[
                { label: "Active Vendors", value: vendors.filter(v => v.isApproved).length },
                { label: "Pending Approval", value: pendingVendors.length },
                { label: "Open Tickets", value: openTickets.length },
                { label: "High Priority", value: highPriority },
                { label: "Total Users", value: users.length },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="text-indigo-200 text-xs">{item.label}</span>
                  <span className={`font-bold text-sm ${
                    item.label === "High Priority" && item.value > 0 ? "text-red-300" :
                    item.label === "Pending Approval" && item.value > 0 ? "text-yellow-300" :
                    "text-white"
                  }`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-white/20">
              <div className="flex items-center justify-between">
                <span className="text-indigo-200 text-xs">Health Score</span>
                <span className={`font-black text-lg ${
                  resolveRate >= 70 ? "text-green-300" :
                  resolveRate >= 50 ? "text-yellow-300" :
                  "text-red-300"
                }`}>
                  {resolveRate >= 70 ? "A" : resolveRate >= 50 ? "B" : resolveRate >= 30 ? "C" : "D"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
