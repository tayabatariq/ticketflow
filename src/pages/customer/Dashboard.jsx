import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getAllTickets } from "../../services/ticketService.js";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Ticket, CheckCircle2, Clock, TrendingUp,
  Plus, ChevronRight, MessageSquare, AlertCircle,
  Calendar, Building2, RefreshCw, Activity,
  Star, Zap, Eye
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
      Submitted: tickets.filter(t => inMonth(t)).length,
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

const CustomerDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      const res = await getAllTickets();
      setTickets(res.data.tickets);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const openTickets = tickets.filter(t => t.status === "open");
  const inprogressTickets = tickets.filter(t => t.status === "inprogress");
  const closedTickets = tickets.filter(t => t.status === "closed");
  const highPriority = tickets.filter(t => t.priority === "high" && t.status !== "closed");
  const recentTickets = [...tickets].sort((a, b) =>
    new Date(b.createdAt) - new Date(a.createdAt)
  ).slice(0, 5);

  const resolveRate = tickets.length > 0
    ? Math.round((closedTickets.length / tickets.length) * 100) : 0;

  // Avg resolution time (days)
  const avgResolutionDays = closedTickets.length > 0
    ? (closedTickets.reduce((sum, t) => {
        const diff = new Date(t.updatedAt) - new Date(t.createdAt);
        return sum + diff / (1000 * 60 * 60 * 24);
      }, 0) / closedTickets.length).toFixed(1)
    : "—";

  const monthlyData = buildMonthlyData(tickets);

  const pieData = [
    { name: "Open", value: openTickets.length, color: "#eab308" },
    { name: "In Progress", value: inprogressTickets.length, color: "#6366f1" },
    { name: "Resolved", value: closedTickets.length, color: "#10b981" },
  ];

  // Companies used
  const companies = [...new Map(
    tickets.map(t => [t.vendorId?._id, t.vendorId])
  ).values()].filter(Boolean);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-indigo-500 text-xs font-semibold uppercase tracking-widest mb-1">
            Customer Portal
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-0.5">{today}</p>
        </div>
        <Link
          to="/tickets/create"
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-lg hover:shadow-indigo-500/25 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          New Ticket
        </Link>
      </div>

      {/* High Priority Alert */}
      {highPriority.length > 0 && (
        <Link to="/tickets">
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6 flex items-center justify-between gap-3 hover:bg-orange-100 transition">
            <div className="flex items-center gap-3 min-w-0">
              <AlertCircle className="w-5 h-5 text-orange-600 shrink-0" />
              <div className="min-w-0">
                <p className="font-semibold text-orange-800 text-xs sm:text-sm">
                  {highPriority.length} High Priority Ticket{highPriority.length > 1 ? "s" : ""} Awaiting Response
                </p>
                <p className="text-orange-600 text-xs hidden sm:block">These need urgent attention from support staff</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-orange-600 shrink-0" />
          </div>
        </Link>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-full sm:w-fit mb-6 overflow-x-auto">
        {["overview", "my tickets", "analytics"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition capitalize whitespace-nowrap ${
              activeTab === tab
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {[
              { icon: Ticket, color: "indigo", count: tickets.length, label: "Total Tickets", bg: "bg-indigo-50", iconBg: "bg-indigo-100", iconColor: "text-indigo-600" },
              { icon: Clock, color: "yellow", count: openTickets.length, label: "Open", bg: "bg-yellow-50", iconBg: "bg-yellow-100", iconColor: "text-yellow-600" },
              { icon: TrendingUp, color: "blue", count: inprogressTickets.length, label: "In Progress", bg: "bg-blue-50", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
              { icon: CheckCircle2, color: "green", count: closedTickets.length, label: "Resolved", bg: "bg-green-50", iconBg: "bg-green-100", iconColor: "text-green-600" },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-2xl p-3.5 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition">
                <div className={`w-9 h-9 sm:w-10 sm:h-10 ${item.iconBg} rounded-xl flex items-center justify-center mb-2.5 sm:mb-3`}>
                  <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.iconColor}`} />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800">{item.count}</p>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

            {/* Resolution Rate */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 sm:p-6 text-white">
              <p className="text-indigo-200 text-xs uppercase tracking-widest mb-1">Resolution Rate</p>
              <p className="text-4xl sm:text-5xl font-black mb-2">{resolveRate}%</p>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div
                  className="h-2 rounded-full bg-white transition-all"
                  style={{ width: `${resolveRate}%` }}
                />
              </div>
              <p className="text-indigo-200 text-xs">
                {closedTickets.length} of {tickets.length} tickets resolved
              </p>
            </div>

            {/* Avg Resolution */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Avg. Resolution</p>
              <div className="flex items-end gap-2 mb-2">
                <p className="text-3xl sm:text-4xl font-black text-gray-800">{avgResolutionDays}</p>
                {avgResolutionDays !== "—" && (
                  <p className="text-gray-500 text-sm mb-1">days</p>
                )}
              </div>
              <p className="text-gray-400 text-xs">Across resolved tickets</p>
            </div>

            {/* High Priority */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm sm:col-span-2 lg:col-span-1">
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">High Priority</p>
              <div className="flex items-end gap-2 mb-2">
                <p className={`text-3xl sm:text-4xl font-black ${highPriority.length > 0 ? "text-red-600" : "text-gray-800"}`}>
                  {highPriority.length}
                </p>
                <p className="text-gray-500 text-sm mb-1">tickets</p>
              </div>
              <p className="text-gray-400 text-xs">Requiring attention</p>
            </div>
          </div>

          {/* Status Breakdown + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">

            {/* Pie Chart */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">Status Breakdown</h2>
              {tickets.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40">
                  <Ticket className="w-10 h-10 text-gray-200 mb-2" />
                  <p className="text-gray-400 text-sm">No tickets yet</p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <ResponsiveContainer width={160} height={160} className="shrink-0">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value" stroke="none">
                        {pieData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} opacity={0.9} />
                        ))}
                      </Pie>
                      <Tooltip content={<DarkTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 w-full space-y-3">
                    {pieData.map(d => {
                      const pct = tickets.length > 0
                        ? Math.round((d.value / tickets.length) * 100) : 0;
                      return (
                        <div key={d.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                              <span className="text-gray-600">{d.name}</span>
                            </div>
                            <span className="font-semibold text-gray-800">{d.value}</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full">
                            <div
                              className="h-1.5 rounded-full transition-all"
                              style={{ width: `${pct}%`, background: d.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Tickets Over Time */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">Tickets Over Last 6 Months</h2>
              <p className="text-xs text-gray-400 mb-4">Monthly ticket submission volume</p>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cgSubmit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="cgResolve" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<DarkTooltip />} />
                  <Area type="monotone" dataKey="Submitted" stroke="#6366f1" strokeWidth={2} fill="url(#cgSubmit)" dot={false} />
                  <Area type="monotone" dataKey="Resolved" stroke="#10b981" strokeWidth={2} fill="url(#cgResolve)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Companies + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">

            {/* Companies Used */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">
                Companies You've Used
              </h2>
              {companies.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-6">No companies yet</p>
              ) : (
                <div className="space-y-3">
                  {companies.map(company => {
                    const companyTickets = tickets.filter(t => t.vendorId?._id === company._id);
                    const resolved = companyTickets.filter(t => t.status === "closed").length;
                    const rate = companyTickets.length > 0
                      ? Math.round((resolved / companyTickets.length) * 100) : 0;
                    return (
                      <div key={company._id} className="flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl hover:bg-gray-50 transition">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0">
                          <span className="text-indigo-600 font-bold text-sm">
                            {company.companyName?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{company.companyName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                              <div
                                className="h-1.5 rounded-full bg-indigo-500 transition-all"
                                style={{ width: `${rate}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-400 shrink-0">{rate}% resolved</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-gray-800">{companyTickets.length}</p>
                          <p className="text-xs text-gray-400">tickets</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { to: "/tickets/create", icon: Plus, label: "New Ticket", desc: "Submit a request", color: "indigo", bg: "bg-indigo-50 hover:bg-indigo-100" },
                  { to: "/tickets", icon: Eye, label: "View Tickets", desc: "Track requests", color: "blue", bg: "bg-blue-50 hover:bg-blue-100" },
                  { to: "/chat", icon: MessageSquare, label: "Live Chat", desc: "Chat with staff", color: "green", bg: "bg-green-50 hover:bg-green-100" },
                  { to: "/profile", icon: Star, label: "My Profile", desc: "Update account", color: "purple", bg: "bg-purple-50 hover:bg-purple-100" },
                ].map(item => (
                  <Link key={item.to} to={item.to}>
                    <div className={`${item.bg} rounded-xl p-3 sm:p-4 transition cursor-pointer group h-full`}>
                      <item.icon className={`w-5 h-5 text-${item.color}-600 mb-2`} />
                      <p className={`text-xs sm:text-sm font-semibold text-${item.color}-700`}>{item.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">{item.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800">Recent Tickets</h2>
              <Link to="/tickets" className="text-indigo-600 text-xs sm:text-sm hover:underline flex items-center gap-1 shrink-0">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            {recentTickets.length === 0 ? (
              <div className="text-center py-12">
                <Ticket className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm mb-3">No tickets yet</p>
                <Link
                  to="/tickets/create"
                  className="inline-block bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
                >
                  Create First Ticket
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {recentTickets.map((ticket) => (
                  <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                    {/* Mobile: stacked card. Desktop (sm+): original row layout */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-3 hover:bg-gray-50 rounded-xl transition">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          ticket.status === "open" ? "bg-yellow-400" :
                          ticket.status === "inprogress" ? "bg-blue-400" : "bg-green-400"
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                            <Building2 className="w-3 h-3 text-gray-400 shrink-0" />
                            <p className="text-xs text-gray-400 truncate">{ticket.vendorId?.companyName}</p>
                            {ticket.assignedTo && (
                              <>
                                <span className="text-gray-300 hidden sm:inline">•</span>
                                <p className="text-xs text-gray-400 hidden sm:block">Staff: {ticket.assignedTo.name}</p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap sm:shrink-0 pl-5 sm:pl-0">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          ticket.priority === "high" ? "bg-red-100 text-red-600" :
                          ticket.priority === "medium" ? "bg-orange-100 text-orange-600" :
                          "bg-gray-100 text-gray-500"
                        }`}>
                          {ticket.priority}
                        </span>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          ticket.status === "open" ? "bg-yellow-100 text-yellow-700" :
                          ticket.status === "inprogress" ? "bg-blue-100 text-blue-700" :
                          "bg-green-100 text-green-700"
                        }`}>
                          {ticket.status}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(ticket.createdAt).toLocaleDateString("en-PK", {
                            day: "numeric", month: "short"
                          })}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── MY TICKETS TAB ── */}
      {activeTab === "my tickets" && (
        <div className="space-y-4">
          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {["all", "open", "inprogress", "closed"].map(status => (
              <button
                key={status}
                onClick={() => {}}
                className="px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition capitalize"
              >
                {status === "all" ? "All" : status} ({
                  status === "all" ? tickets.length :
                  tickets.filter(t => t.status === status).length
                })
              </button>
            ))}
            <Link to="/tickets/create" className="w-full sm:w-auto sm:ml-auto">
              <button className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition w-full sm:w-auto">
                <Plus className="w-4 h-4" />
                New Ticket
              </button>
            </Link>
          </div>

          {tickets.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 sm:p-16 text-center">
              <Ticket className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 font-medium">No tickets found</p>
              <Link to="/tickets/create">
                <button className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition">
                  Create First Ticket
                </button>
              </Link>
            </div>
          ) : (
            tickets.map((ticket) => (
              <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5 hover:shadow-md hover:border-indigo-100 transition">
                  <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 truncate text-sm sm:text-base">{ticket.title}</h3>
                      <p className="text-gray-500 text-xs sm:text-sm mt-1 line-clamp-2">{ticket.description}</p>
                    </div>
                    <div className="flex flex-row sm:flex-col gap-1.5 shrink-0">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full text-center whitespace-nowrap ${
                        ticket.status === "open" ? "bg-yellow-100 text-yellow-700" :
                        ticket.status === "inprogress" ? "bg-blue-100 text-blue-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {ticket.status}
                      </span>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full text-center whitespace-nowrap ${
                        ticket.priority === "high" ? "bg-red-100 text-red-600" :
                        ticket.priority === "medium" ? "bg-orange-100 text-orange-600" :
                        "bg-gray-100 text-gray-500"
                      }`}>
                        {ticket.priority}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-400 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Building2 className="w-3 h-3 shrink-0" />
                      <span className="truncate max-w-[140px] sm:max-w-none">{ticket.vendorId?.companyName || "N/A"}</span>
                    </div>
                    {ticket.assignedTo && (
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-indigo-400 shrink-0" />
                        <span className="text-indigo-500 truncate max-w-[140px] sm:max-w-none">Assigned to {ticket.assignedTo.name}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 shrink-0" />
                      <span>{new Date(ticket.createdAt).toLocaleDateString("en-PK", {
                        day: "numeric", month: "short", year: "numeric"
                      })}</span>
                    </div>
                    {ticket.status === "closed" && (
                      <div className="flex items-center gap-1 text-green-500">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Resolved</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      )}

      {/* ── ANALYTICS TAB ── */}
      {activeTab === "analytics" && (
        <div className="space-y-4 sm:space-y-6">

          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: "Total Submitted", value: tickets.length, color: "indigo" },
              { label: "Resolved", value: closedTickets.length, color: "green" },
              { label: "Resolution Rate", value: `${resolveRate}%`, color: "purple" },
              { label: "Avg Resolution", value: `${avgResolutionDays}d`, color: "blue" },
            ].map(item => (
              <div key={item.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5">
                <p className="text-2xl sm:text-3xl font-black text-gray-800">{item.value}</p>
                <p className="text-gray-500 text-xs mt-1">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Monthly Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-sm sm:text-base font-semibold text-gray-800">My Ticket History</h2>
                <p className="text-xs text-gray-400 mt-0.5">Submitted vs Resolved over 6 months</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-indigo-600">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Submitted
                </span>
                <span className="flex items-center gap-1.5 text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />Resolved
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220} className="sm:!h-[250px]">
              <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cgS2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="cgR2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<DarkTooltip />} />
                <Area type="monotone" dataKey="Submitted" stroke="#6366f1" strokeWidth={2} fill="url(#cgS2)" dot={false} />
                <Area type="monotone" dataKey="Resolved" stroke="#10b981" strokeWidth={2} fill="url(#cgR2)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Priority Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">Priority Breakdown</h2>
              <div className="space-y-4">
                {[
                  { label: "High", value: tickets.filter(t => t.priority === "high").length, color: "#ef4444", bg: "bg-red-50 text-red-600" },
                  { label: "Medium", value: tickets.filter(t => t.priority === "medium").length, color: "#f97316", bg: "bg-orange-50 text-orange-600" },
                  { label: "Low", value: tickets.filter(t => t.priority === "low").length, color: "#3b82f6", bg: "bg-blue-50 text-blue-600" },
                ].map(p => {
                  const pct = tickets.length > 0 ? Math.round((p.value / tickets.length) * 100) : 0;
                  return (
                    <div key={p.label}>
                      <div className="flex justify-between items-center mb-2">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.bg}`}>{p.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">{p.value}</span>
                          <span className="text-gray-400 text-xs">({pct}%)</span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full">
                        <div
                          className="h-2 rounded-full transition-all"
                          style={{ width: `${pct}%`, background: p.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Company Usage */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-4">Company Usage</h2>
              {companies.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">No data yet</p>
              ) : (
                <div className="space-y-3">
                  {companies.map(company => {
                    const count = tickets.filter(t => t.vendorId?._id === company._id).length;
                    const pct = tickets.length > 0 ? Math.round((count / tickets.length) * 100) : 0;
                    return (
                      <div key={company._id}>
                        <div className="flex justify-between items-center mb-1.5 gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-6 h-6 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
                              <span className="text-indigo-600 text-xs font-bold">
                                {company.companyName?.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <span className="text-sm text-gray-700 truncate">{company.companyName}</span>
                          </div>
                          <span className="text-gray-800 font-bold text-xs sm:text-sm shrink-0">{count} tickets</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full">
                          <div
                            className="h-1.5 rounded-full bg-indigo-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CustomerDashboard;
