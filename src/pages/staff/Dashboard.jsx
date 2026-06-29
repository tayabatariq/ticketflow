import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getAllTickets } from "../../services/ticketService.js";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";
import {
  Ticket, CheckCircle2, Clock, TrendingUp,
  RefreshCw, ChevronRight, Activity, MessageSquare,
  AlertCircle, Award, Target, User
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
      Assigned: tickets.filter(t => inMonth(t)).length,
      Resolved: tickets.filter(t => t.status === "closed" && inMonth(t)).length,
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

const StaffDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      const res = await getAllTickets();
      setTickets(res.data.tickets);
      setLastRefresh(new Date());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const openTickets       = tickets.filter(t => t.status === "open");
  const inprogressTickets = tickets.filter(t => t.status === "inprogress");
  const closedTickets     = tickets.filter(t => t.status === "closed");
  const highPriority      = tickets.filter(t => t.priority === "high" && t.status !== "closed");
  const todayResolved     = closedTickets.filter(t => {
    const d = new Date(t.updatedAt);
    return d.toDateString() === new Date().toDateString();
  });

  const resolveRate = tickets.length > 0
    ? Math.round((closedTickets.length / tickets.length) * 100) : 0;

  const grade      = resolveRate >= 70 ? "A" : resolveRate >= 50 ? "B" : resolveRate >= 30 ? "C" : "D";
  const gradeColor = resolveRate >= 70 ? "text-emerald-400" :
    resolveRate >= 50 ? "text-yellow-400" :
    resolveRate >= 30 ? "text-orange-400" : "text-red-400";

  const monthlyData = buildMonthlyData(tickets);

  const priorityData = [
    { name: "High",   value: tickets.filter(t => t.priority === "high").length,   fill: "#ef4444" },
    { name: "Medium", value: tickets.filter(t => t.priority === "medium").length, fill: "#f97316" },
    { name: "Low",    value: tickets.filter(t => t.priority === "low").length,    fill: "#3b82f6" },
  ];

  const uniqueCustomers = [...new Set(tickets.map(t => t.customerId?._id).filter(Boolean))];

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            Welcome, {user?.name}!
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-indigo-500/50 px-4 py-2 rounded-xl text-sm font-medium transition-all w-full sm:w-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* ── High Priority Alert ── */}
      {highPriority.length > 0 && (
        <Link to="/tickets">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-3 sm:p-4 mb-6 flex items-center justify-between gap-3 hover:bg-red-100 transition">
            <div className="flex items-center gap-3 min-w-0">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <div className="min-w-0">
                <p className="font-semibold text-red-800 text-xs sm:text-sm">
                  {highPriority.length} High Priority Ticket{highPriority.length > 1 ? "s" : ""} Need Attention
                </p>
                <p className="text-red-600 text-xs hidden sm:block">Please resolve these urgently</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-red-600 shrink-0" />
          </div>
        </Link>
      )}

      {/* ── Main layout: stacked mobile, side-by-side lg+ ── */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── Left — Main Content ── */}
        <div className="flex-1 min-w-0">

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {[
              { to: "/tickets",                   icon: Ticket,       color: "indigo", count: tickets.length,          label: "Total Assigned", badge: "All Time" },
              { to: "/tickets?filter=open",        icon: Clock,        color: "yellow", count: openTickets.length,       label: "Open Tickets",   badge: "Pending"  },
              { to: "/tickets?filter=inprogress",  icon: TrendingUp,   color: "blue",   count: inprogressTickets.length, label: "In Progress",    badge: "Active"   },
              { to: "/tickets?filter=closed",      icon: CheckCircle2, color: "green",  count: closedTickets.length,     label: "Resolved",       badge: `${resolveRate}%` },
            ].map((item) => (
              <Link key={item.label} to={item.to} className="block group">
                <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-${item.color}-500/40 hover:bg-slate-800/80 transition-all duration-300`}>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 bg-${item.color}-500/10 border border-${item.color}-500/20 rounded-xl flex items-center justify-center`}>
                      <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 text-${item.color}-400`} />
                    </div>
                    <span className={`text-xs font-medium text-${item.color}-400 bg-${item.color}-500/10 border border-${item.color}-500/20 px-1.5 sm:px-2 py-0.5 rounded-lg hidden sm:inline`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{item.count}</p>
                  <p className="text-slate-500 text-[10px] sm:text-xs uppercase tracking-wider">{item.label}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Ticket Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {/* Overview card — full width mobile, 2/3 desktop */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm sm:text-base font-semibold text-gray-800">My Ticket Overview</h2>
                <Activity className="w-4 h-4 text-gray-400" />
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-5">
                <div className="text-center p-3 sm:p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mx-auto mb-1" />
                  <p className="text-xl sm:text-2xl font-bold text-yellow-600">{openTickets.length}</p>
                  <p className="text-yellow-600 text-[10px] sm:text-xs font-medium mt-1">Open</p>
                </div>
                <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 mx-auto mb-1" />
                  <p className="text-xl sm:text-2xl font-bold text-blue-600">{inprogressTickets.length}</p>
                  <p className="text-blue-600 text-[10px] sm:text-xs font-medium mt-1">In Progress</p>
                </div>
                <div className="text-center p-3 sm:p-4 bg-green-50 rounded-xl border border-green-100">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mx-auto mb-1" />
                  <p className="text-xl sm:text-2xl font-bold text-green-600">{closedTickets.length}</p>
                  <p className="text-green-600 text-[10px] sm:text-xs font-medium mt-1">Closed</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-5">
                <div className="bg-gray-50 rounded-xl p-2.5 sm:p-3 text-center">
                  <p className="text-base sm:text-lg font-bold text-gray-800">{uniqueCustomers.length}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">Customers</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-2.5 sm:p-3 text-center">
                  <p className="text-base sm:text-lg font-bold text-red-600">{highPriority.length}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">High Priority</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-2.5 sm:p-3 text-center">
                  <p className="text-base sm:text-lg font-bold text-indigo-600">{todayResolved.length}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">Today</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Resolution Rate</span>
                  <span className="font-semibold text-gray-700">{resolveRate}% resolved</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="h-2.5 rounded-full transition-all duration-700"
                    style={{
                      width: `${resolveRate}%`,
                      background: resolveRate >= 70 ? "#10b981" : resolveRate >= 40 ? "#f59e0b" : "#ef4444"
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Priority Breakdown */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
              <div className="mb-4">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Priority Levels</p>
                <h3 className="text-white font-bold text-sm sm:text-base">Ticket Urgency</h3>
              </div>
              <div className="space-y-4">
                {priorityData.map(p => {
                  const pct = tickets.length > 0
                    ? Math.round((p.value / tickets.length) * 100) : 0;
                  return (
                    <div key={p.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
                          <span className="text-xs text-slate-400">{p.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-200 font-bold text-sm">{p.value}</span>
                          <span className="text-slate-600 text-xs">({pct}%)</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: p.fill, opacity: 0.85 }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">My Grade</p>
                <span className={`text-5xl font-black ${gradeColor}`}>{grade}</span>
                <p className="text-slate-300 text-sm mt-1">
                  {resolveRate >= 70 ? "Excellent Work" :
                   resolveRate >= 50 ? "Good Progress" :
                   resolveRate >= 30 ? "Keep Going" : "Need Improvement"}
                </p>
              </div>
            </div>
          </div>

          {/* Area Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">My Activity</p>
                <h3 className="text-white font-bold text-sm sm:text-base">Last 6 Months Performance</h3>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-indigo-400">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />Assigned
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />Resolved
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="sgAssigned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="sgResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill:"#475569", fontSize:10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:"#475569", fontSize:10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<DarkTooltip />} />
                <Area type="monotone" dataKey="Assigned" stroke="#6366f1" strokeWidth={2} fill="url(#sgAssigned)" dot={false} />
                <Area type="monotone" dataKey="Resolved" stroke="#10b981" strokeWidth={2} fill="url(#sgResolved)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800">My Tickets</h2>
              <Link to="/tickets" className="text-indigo-600 text-xs sm:text-sm hover:underline flex items-center gap-1">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            {tickets.length === 0 ? (
              <div className="text-center py-10">
                <Ticket className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">No tickets assigned yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {tickets.slice(0, 6).map((ticket) => (
                  <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                    <div className="flex items-center gap-3 p-2.5 sm:p-3 hover:bg-gray-50 rounded-xl transition">
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        ticket.status === "open" ? "bg-yellow-400" :
                        ticket.status === "inprogress" ? "bg-blue-400" : "bg-green-400"
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                        <p className="text-xs text-gray-400 truncate">
                          {ticket.customerId?.name} • {ticket.vendorId?.companyName}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <span className={`text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-medium hidden sm:inline ${
                          ticket.priority === "high"   ? "bg-red-100 text-red-600" :
                          ticket.priority === "medium" ? "bg-orange-100 text-orange-600" :
                          "bg-gray-100 text-gray-500"
                        }`}>
                          {ticket.priority}
                        </span>
                        <span className={`text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-medium ${
                          ticket.status === "open"       ? "bg-yellow-100 text-yellow-700" :
                          ticket.status === "inprogress" ? "bg-blue-100 text-blue-700" :
                          "bg-green-100 text-green-700"
                        }`}>
                          {ticket.status}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Right Panel ──
            Mobile: shown below main content as a horizontal grid
            lg+: vertical sidebar (w-64) — original layout
        ── */}
        <div className="lg:w-64 lg:shrink-0">

          {/* Mobile: 2-col grid for profile + quick actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

            {/* Staff Profile */}
            <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl p-4 sm:p-5 text-white">
              <div className="flex items-center gap-3 mb-4">
                {user?.profileImage ? (
                  <img src={user.profileImage} alt={user.name}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover border-2 border-white/20 shrink-0" />
                ) : (
                  <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-white text-lg sm:text-xl font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-bold text-sm truncate">{user?.name}</p>
                  <p className="text-orange-200 text-xs">Support Agent</p>
                </div>
              </div>

              {user?.vendorId && (
                <div className="bg-white/10 rounded-xl p-3 mb-4">
                  <p className="text-orange-200 text-xs mb-1">Works at</p>
                  <p className="text-white font-semibold text-sm truncate">
                    {user.vendorId?.companyName || "Company"}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                {[
                  { label: "Total Assigned", value: tickets.length },
                  { label: "Resolved",       value: closedTickets.length },
                  { label: "In Progress",    value: inprogressTickets.length },
                  { label: "Today Resolved", value: todayResolved.length },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-orange-200 text-xs">{item.label}</span>
                    <span className="text-white font-bold text-sm">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                <span className="text-orange-200 text-xs">My Grade</span>
                <span className={`text-2xl font-black ${gradeColor}`}>{grade}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">
              <h3 className="text-gray-800 font-semibold text-sm mb-4">Quick Actions</h3>
              <div className="space-y-1.5 sm:space-y-2">
                {[
                  { to: "/tickets", icon: Ticket,       label: "My Tickets", color: "indigo" },
                  { to: "/chat",    icon: MessageSquare, label: "Live Chat",  color: "green"  },
                  { to: "/profile", icon: User,          label: "My Profile", color: "orange" },
                ].map(item => (
                  <Link key={item.to} to={item.to}>
                    <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 transition group">
                      <div className="flex items-center gap-2.5">
                        <item.icon className={`w-4 h-4 text-${item.color}-500`} />
                        <span className="text-gray-700 text-sm group-hover:text-gray-900">{item.label}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Performance Goal */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-indigo-400" />
                <h3 className="text-white font-semibold text-sm">Performance Goal</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Resolution Target</span>
                    <span className="text-slate-200">{resolveRate}% / 70%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full">
                    <div className="h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(resolveRate, 100)}%`,
                        background: resolveRate >= 70 ? "#10b981" : "#6366f1"
                      }} />
                  </div>
                  {resolveRate >= 70 ? (
                    <p className="text-emerald-400 text-xs mt-1.5 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Target achieved!
                    </p>
                  ) : (
                    <p className="text-slate-500 text-xs mt-1.5">
                      {70 - resolveRate}% more to reach target
                    </p>
                  )}
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Today's Goal</span>
                    <span className="text-slate-200">{todayResolved.length} / 5</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full">
                    <div className="h-2 rounded-full bg-yellow-400 transition-all"
                      style={{ width: `${Math.min((todayResolved.length / 5) * 100, 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Customers */}
            {tickets.length > 0 && (
              <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-gray-800 font-semibold text-sm">My Customers</h3>
                </div>
                <div className="space-y-3">
                  {[...new Map(
                    tickets.map(t => [t.customerId?._id, t.customerId])
                  ).values()].filter(Boolean).slice(0, 4).map((customer) => {
                    const customerTickets = tickets.filter(t => t.customerId?._id === customer._id);
                    return (
                      <div key={customer._id} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                          <span className="text-green-600 font-bold text-xs">
                            {customer.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">{customer.name}</p>
                          <p className="text-xs text-gray-400">{customerTickets.length} ticket{customerTickets.length !== 1 ? "s" : ""}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>{/* end right-panel grid */}
        </div>
      </div>
    </Layout>
  );
};

export default StaffDashboard;
