import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getMyStaff } from "../../services/vendorService.js";
import { getAllTickets } from "../../services/ticketService.js";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Users, Ticket, CheckCircle2, Clock, AlertCircle,
  TrendingUp, ArrowRight, UserCog, RefreshCw,
  ChevronRight, Activity, BarChart2, Award,
  AlertTriangle, UserCheck, Target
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

const VendorDashboard = () => {
  const [staff, setStaff] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      const [staffRes, ticketRes] = await Promise.all([
        getMyStaff(),
        getAllTickets(),
      ]);
      setStaff(staffRes.data.staff);
      setTickets(ticketRes.data.tickets);
      setLastRefresh(new Date());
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
  const unassignedTickets = tickets.filter(t => !t.assignedTo);
  const highPriorityTickets = tickets.filter(t => t.priority === "high" && t.status !== "closed");

  const resolveRate = tickets.length > 0
    ? Math.round((closedTickets.length / tickets.length) * 100) : 0;

  const staffPerformance = staff.map(member => ({
    ...member,
    assignedCount: tickets.filter(t =>
      t.assignedTo?._id === member._id || t.assignedTo === member._id
    ).length,
    closedCount: tickets.filter(t =>
      (t.assignedTo?._id === member._id || t.assignedTo === member._id)
      && t.status === "closed"
    ).length,
  }));

  const monthlyData = buildMonthlyData(tickets);

  const pieData = [
    { name: "Open", value: openTickets.length, color: "#eab308" },
    { name: "In Progress", value: inprogressTickets.length, color: "#6366f1" },
    { name: "Closed", value: closedTickets.length, color: "#10b981" },
  ];

  const staffBarData = staffPerformance.map(s => ({
    name: s.name.split(" ")[0],
    Assigned: s.assignedCount,
    Resolved: s.closedCount,
  }));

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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            Welcome back, {user?.name}!
          </h1>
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

      {/* Alerts */}
      <div className="space-y-3 mb-6">
        {unassignedTickets.length > 0 && (
          <Link to="/tickets">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center justify-between hover:bg-red-100 transition">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                <div>
                  <p className="font-semibold text-red-800 text-sm">
                    {unassignedTickets.length} Unassigned Ticket{unassignedTickets.length > 1 ? "s" : ""}
                  </p>
                  <p className="text-red-600 text-xs">Assign to staff immediately</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-red-600 shrink-0" />
            </div>
          </Link>
        )}
        {highPriorityTickets.length > 0 && (
          <Link to="/tickets">
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-center justify-between hover:bg-orange-100 transition">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 shrink-0" />
                <div>
                  <p className="font-semibold text-orange-800 text-sm">
                    {highPriorityTickets.length} High Priority Open Ticket{highPriorityTickets.length > 1 ? "s" : ""}
                  </p>
                  <p className="text-orange-600 text-xs">Needs urgent attention</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-orange-600 shrink-0" />
            </div>
          </Link>
        )}
      </div>

      {/* Main Layout — stacks on mobile, side-by-side on xl */}
      <div className="flex flex-col xl:flex-row gap-6">

        {/* Left — Main Content */}
        <div className="flex-1 min-w-0">

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {[
              { to: "/vendor/staff", icon: UserCog, color: "blue", count: staff.length, label: "Total Staff", badge: "Team", badgeColor: "blue" },
              { to: "/tickets", icon: Ticket, color: "indigo", count: tickets.length, label: "Total Tickets", badge: "All Time", badgeColor: "indigo" },
              { to: "/tickets", icon: Clock, color: "yellow", count: openTickets.length, label: "Open Tickets", badge: "Pending", badgeColor: "yellow" },
              { to: "/tickets", icon: CheckCircle2, color: "green", count: closedTickets.length, label: "Resolved", badge: `${resolveRate}%`, badgeColor: "green" },
            ].map((item) => (
              <Link key={item.label} to={item.to} className="block group">
                <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-${item.color}-500/40 hover:bg-slate-800/80 transition-all duration-300`}>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 bg-${item.color}-500/10 border border-${item.color}-500/20 rounded-xl flex items-center justify-center group-hover:bg-${item.color}-500/20 transition-colors`}>
                      <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 text-${item.color}-400`} />
                    </div>
                    <span className={`text-xs font-medium text-${item.badgeColor}-400 bg-${item.badgeColor}-500/10 border border-${item.badgeColor}-500/20 px-2 py-0.5 rounded-lg hidden sm:inline`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{item.count}</p>
                  <p className="text-slate-500 text-xs uppercase tracking-wider">{item.label}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Ticket Breakdown + Pie */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-gray-800">Ticket Overview</h2>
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

              {/* Extra stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                <div className="bg-gray-50 rounded-xl p-2 sm:p-3 text-center">
                  <p className="text-base sm:text-lg font-bold text-gray-800">{uniqueCustomers.length}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Customers</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-2 sm:p-3 text-center">
                  <p className="text-base sm:text-lg font-bold text-red-600">
                    {tickets.filter(t => t.priority === "high").length}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">High Priority</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-2 sm:p-3 text-center">
                  <p className="text-base sm:text-lg font-bold text-orange-600">
                    {unassignedTickets.length}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Unassigned</p>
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

            {/* Pie Chart */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="mb-3">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Status Split</p>
                <h3 className="text-white font-bold">Distribution</h3>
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
              <div className="space-y-2 mt-2">
                {pieData.map(d => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                      <span className="text-slate-400">{d.name}</span>
                    </div>
                    <span className="text-white font-bold">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Area Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Ticket Volume</p>
                <h3 className="text-white font-bold">Last 6 Months Activity</h3>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-xs flex-wrap">
                <span className="flex items-center gap-1.5 text-yellow-400">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />Open
                </span>
                <span className="flex items-center gap-1.5 text-indigo-400">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />In Progress
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />Closed
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="vgOpen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="vgProgress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="vgClosed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<DarkTooltip />} />
                <Area type="monotone" dataKey="Open" stroke="#eab308" strokeWidth={2} fill="url(#vgOpen)" dot={false} />
                <Area type="monotone" dataKey="InProgress" stroke="#6366f1" strokeWidth={2} fill="url(#vgProgress)" dot={false} />
                <Area type="monotone" dataKey="Closed" stroke="#10b981" strokeWidth={2} fill="url(#vgClosed)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Staff Bar Chart */}
          {staffBarData.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Staff Analytics</p>
                  <h3 className="text-white font-bold">Assigned vs Resolved</h3>
                </div>
                <BarChart2 className="w-4 h-4 text-slate-600" />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={staffBarData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={20} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<DarkTooltip />} />
                  <Bar dataKey="Assigned" fill="#6366f1" opacity={0.8} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Resolved" fill="#10b981" opacity={0.8} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Staff Performance Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-800">Staff Performance</h2>
              <Link to="/vendor/staff" className="text-indigo-600 text-sm hover:underline flex items-center gap-1">
                Manage <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            {staff.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-3 text-sm">No staff members yet</p>
                <Link to="/vendor/staff" className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition">
                  + Add Staff Member
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6">
                <table className="w-full text-sm min-w-[560px]">
                  <thead>
                    <tr className="text-left text-gray-500 border-b border-gray-100">
                      <th className="pb-3 font-medium">Staff Member</th>
                      <th className="pb-3 font-medium hidden sm:table-cell">Email</th>
                      <th className="pb-3 font-medium text-center">Assigned</th>
                      <th className="pb-3 font-medium text-center">Resolved</th>
                      <th className="pb-3 font-medium hidden md:table-cell">Performance</th>
                      <th className="pb-3 font-medium text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {staffPerformance.map((member) => {
                      const rate = member.assignedCount > 0
                        ? Math.round((member.closedCount / member.assignedCount) * 100) : 0;
                      const grade = rate >= 70 ? "A" : rate >= 50 ? "B" : rate >= 30 ? "C" : "D";
                      const gradeColor = rate >= 70 ? "text-green-600 bg-green-50" :
                        rate >= 50 ? "text-blue-600 bg-blue-50" :
                        rate >= 30 ? "text-yellow-600 bg-yellow-50" : "text-red-600 bg-red-50";
                      return (
                        <tr key={member._id} className="hover:bg-gray-50 transition">
                          <td className="py-4">
                            <div className="flex items-center gap-2 sm:gap-3">
                              {member.profileImage ? (
                                <img src={member.profileImage} alt={member.name}
                                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover shrink-0" />
                              ) : (
                                <div className="w-8 h-8 sm:w-9 sm:h-9 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
                                  <span className="text-indigo-600 font-bold text-sm">
                                    {member.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              )}
                              <span className="font-medium text-gray-800 truncate max-w-[80px] sm:max-w-none">{member.name}</span>
                            </div>
                          </td>
                          <td className="py-4 text-gray-500 hidden sm:table-cell">{member.email}</td>
                          <td className="py-4 text-center">
                            <span className="bg-blue-50 text-blue-600 px-2 sm:px-3 py-1 rounded-full text-xs font-medium">
                              {member.assignedCount}
                            </span>
                          </td>
                          <td className="py-4 text-center">
                            <span className="bg-green-50 text-green-600 px-2 sm:px-3 py-1 rounded-full text-xs font-medium">
                              {member.closedCount}
                            </span>
                          </td>
                          <td className="py-4 w-32 hidden md:table-cell">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-100 rounded-full h-2">
                                <div
                                  className="h-2 rounded-full transition-all"
                                  style={{
                                    width: `${rate}%`,
                                    background: rate >= 70 ? "#10b981" : rate >= 50 ? "#6366f1" : rate >= 30 ? "#f59e0b" : "#ef4444"
                                  }}
                                />
                              </div>
                              <span className="text-xs text-gray-500 w-8">{rate}%</span>
                            </div>
                          </td>
                          <td className="py-4 text-center">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${gradeColor}`}>
                              {grade}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-800">Recent Tickets</h2>
              <Link to="/tickets" className="text-indigo-600 text-sm hover:underline flex items-center gap-1">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            {tickets.length === 0 ? (
              <p className="text-center text-gray-400 py-8 text-sm">No tickets yet</p>
            ) : (
              <div className="space-y-2">
                {tickets.slice(0, 5).map((ticket) => (
                  <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                    <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition">
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        ticket.status === "open" ? "bg-yellow-400" :
                        ticket.status === "inprogress" ? "bg-blue-400" : "bg-green-400"
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                        <p className="text-xs text-gray-400 truncate">
                          {ticket.customerId?.name} •{" "}
                          {ticket.assignedTo ? `Staff: ${ticket.assignedTo.name}` : "Unassigned"}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <span className={`text-xs px-2 sm:px-2.5 py-1 rounded-full font-medium ${
                          ticket.priority === "high" ? "bg-red-100 text-red-600" :
                          ticket.priority === "medium" ? "bg-orange-100 text-orange-600" :
                          "bg-gray-100 text-gray-500"
                        }`}>
                          {ticket.priority}
                        </span>
                        <span className="text-xs text-gray-400 hidden sm:inline">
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

        {/* Right Panel — full width on mobile, fixed sidebar on xl */}
        <div className="w-full xl:w-64 xl:shrink-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">

          {/* Company Summary */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 text-white">
            <h3 className="font-semibold text-sm mb-1">Company Summary</h3>
            <p className="text-indigo-200 text-xs mb-4">Real-time overview</p>
            <div className="space-y-3">
              {[
                { label: "Total Staff", value: staff.length, icon: Users },
                { label: "Active Tickets", value: openTickets.length + inprogressTickets.length, icon: Ticket },
                { label: "Resolved Today", value: closedTickets.filter(t => {
                  const d = new Date(t.updatedAt);
                  const today = new Date();
                  return d.toDateString() === today.toDateString();
                }).length, icon: CheckCircle2 },
                { label: "Customers", value: uniqueCustomers.length, icon: UserCheck },
                { label: "Unassigned", value: unassignedTickets.length, icon: AlertCircle },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <item.icon className="w-3.5 h-3.5 text-indigo-300" />
                    <span className="text-indigo-200 text-xs">{item.label}</span>
                  </div>
                  <span className={`font-bold text-sm ${
                    item.label === "Unassigned" && item.value > 0 ? "text-red-300" : "text-white"
                  }`}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-white/20">
              <div className="flex items-center justify-between">
                <span className="text-indigo-200 text-xs">Resolution Rate</span>
                <span className={`font-black text-lg ${
                  resolveRate >= 70 ? "text-green-300" :
                  resolveRate >= 50 ? "text-yellow-300" : "text-red-300"
                }`}>
                  {resolveRate}%
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <h3 className="text-gray-800 font-semibold text-sm mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { to: "/vendor/staff", icon: UserCog, label: "Manage Staff", color: "blue" },
                { to: "/tickets", icon: Ticket, label: "All Tickets", color: "indigo" },
                { to: "/profile", icon: Target, label: "My Profile", color: "purple" },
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

          {/* Top Performer */}
          {staffPerformance.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-yellow-400" />
                <h3 className="text-white font-semibold text-sm">Top Performer</h3>
              </div>
              {(() => {
                const top = [...staffPerformance].sort((a, b) => {
                  const rateA = a.assignedCount > 0 ? (a.closedCount / a.assignedCount) : 0;
                  const rateB = b.assignedCount > 0 ? (b.closedCount / b.assignedCount) : 0;
                  return rateB - rateA;
                })[0];
                const rate = top.assignedCount > 0
                  ? Math.round((top.closedCount / top.assignedCount) * 100) : 0;
                return (
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      {top.profileImage ? (
                        <img src={top.profileImage} alt={top.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-yellow-400/30" />
                      ) : (
                        <div className="w-10 h-10 bg-yellow-500/10 border border-yellow-500/20 rounded-full flex items-center justify-center">
                          <span className="text-yellow-400 font-bold">
                            {top.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="text-white text-sm font-medium">{top.name}</p>
                        <p className="text-slate-400 text-xs">{top.closedCount} tickets resolved</p>
                      </div>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-yellow-400 transition-all"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-slate-500">Resolution Rate</span>
                      <span className="text-yellow-400 font-bold">{rate}%</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Health Score */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Team Health</h3>
            <div className="text-center">
              <span className={`text-6xl font-black ${
                resolveRate >= 70 ? "text-emerald-400" :
                resolveRate >= 50 ? "text-yellow-400" :
                resolveRate >= 30 ? "text-orange-400" : "text-red-400"
              }`}>
                {resolveRate >= 70 ? "A" : resolveRate >= 50 ? "B" : resolveRate >= 30 ? "C" : "D"}
              </span>
              <p className="text-slate-300 text-sm font-semibold mt-1">
                {resolveRate >= 70 ? "Excellent" : resolveRate >= 50 ? "Good" : resolveRate >= 30 ? "Fair" : "Needs Work"}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">Based on resolution rate</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VendorDashboard;
