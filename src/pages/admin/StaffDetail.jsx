import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getUserById } from "../../services/userService.js";
import { getStaffTickets } from "../../services/ticketService.js";

const statusColors = {
  open: "bg-yellow-100 text-yellow-700",
  inprogress: "bg-blue-100 text-blue-700",
  closed: "bg-green-100 text-green-700",
};

const priorityColors = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-orange-100 text-orange-600",
  high: "bg-red-100 text-red-600",
};

const StaffDetail = () => {
  const { id } = useParams();
  const [staff, setStaff] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [staffRes, ticketRes] = await Promise.all([
          getUserById(id),
          getStaffTickets(id),
        ]);
        setStaff(staffRes.data.user);
        setTickets(ticketRes.data.tickets);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Unique customers
  const uniqueCustomers = [...new Map(
    tickets.map(t => [t.customerId?._id, t.customerId])
  ).values()].filter(Boolean);

  const openTickets = tickets.filter(t => t.status === "open");
  const inprogressTickets = tickets.filter(t => t.status === "inprogress");
  const closedTickets = tickets.filter(t => t.status === "closed");
  const resolveRate = tickets.length > 0
    ? Math.round((closedTickets.length / tickets.length) * 100)
    : 0;

  const filteredTickets = filter === "all"
    ? tickets
    : tickets.filter(t => t.status === filter);

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  if (!staff) return (
    <Layout>
      <p className="text-center text-gray-400 py-16">Staff member not found</p>
    </Layout>
  );

  return (
    <Layout>
      {/* Back */}
      <Link
        to="/admin/staff"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Staff
      </Link>

      {/* Staff Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="h-24 bg-gradient-to-r from-orange-500 to-orange-700"></div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-4 flex-wrap gap-4">
            <div className="flex items-end gap-4">
              {staff.profileImage ? (
                <img
                  src={staff.profileImage}
                  alt={staff.name}
                  className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl flex items-center justify-center shadow-lg border-4 border-white">
                  <span className="text-white text-3xl font-bold">
                    {staff.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="mb-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-xl font-bold text-gray-800">{staff.name}</h1>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-orange-100 text-orange-700">
                    Staff
                  </span>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    staff.isVerified
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {staff.isVerified ? "Verified" : "Unverified"}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mt-0.5">{staff.email}</p>
                <p className="text-gray-400 text-xs mt-0.5">
                  Joined {new Date(staff.createdAt).toLocaleDateString("en-PK", {
                    day: "numeric", month: "long", year: "numeric"
                  })}
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center gap-5 mb-2">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{tickets.length}</p>
                <p className="text-xs text-gray-400">Total</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{openTickets.length}</p>
                <p className="text-xs text-gray-400">Open</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{inprogressTickets.length}</p>
                <p className="text-xs text-gray-400">In Progress</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{closedTickets.length}</p>
                <p className="text-xs text-gray-400">Resolved</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600">{resolveRate}%</p>
                <p className="text-xs text-gray-400">Rate</p>
              </div>
            </div>
          </div>

          {/* Vendor Info */}
          {staff.vendorId && (
            <Link
              to={`/admin/vendors/${staff.vendorId._id || staff.vendorId}`}
              className="inline-flex items-center gap-3 bg-indigo-50 border border-indigo-100 rounded-xl p-3 hover:bg-indigo-100 transition"
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {staff.vendorId?.companyName?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-xs text-indigo-400">Works at</p>
                <p className="text-sm font-medium text-indigo-700">
                  {staff.vendorId?.companyName || "Company"}
                </p>
              </div>
              <svg className="w-4 h-4 text-indigo-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      {/* Performance Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Resolution Performance</span>
          <span className="text-sm font-bold text-indigo-600">{resolveRate}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-700 ${
              resolveRate >= 70 ? "bg-green-500" :
              resolveRate >= 40 ? "bg-yellow-500" : "bg-red-400"
            }`}
            style={{ width: `${resolveRate}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1.5">
          <span>0%</span>
          <span className={
            resolveRate >= 70 ? "text-green-500 font-medium" :
            resolveRate >= 40 ? "text-yellow-500 font-medium" : "text-red-400 font-medium"
          }>
            {resolveRate >= 70 ? "Excellent" : resolveRate >= 40 ? "Average" : "Needs Improvement"}
          </span>
          <span>100%</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { key: "overview", label: "Overview" },
          { key: "tickets", label: `Tickets (${tickets.length})` },
          { key: "customers", label: `Customers (${uniqueCustomers.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition ${
              activeTab === tab.key
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Stats Cards */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Ticket Breakdown</h2>
            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                { label: "Open", count: openTickets.length, color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
                { label: "In Progress", count: inprogressTickets.length, color: "bg-blue-50 text-blue-600 border-blue-100" },
                { label: "Resolved", count: closedTickets.length, color: "bg-green-50 text-green-600 border-green-100" },
              ].map((s) => (
                <div key={s.label} className={`text-center p-3 rounded-xl border ${s.color}`}>
                  <p className="text-2xl font-bold">{s.count}</p>
                  <p className="text-xs font-medium mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-50 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Customers Served</span>
                <span className="font-medium text-gray-700">{uniqueCustomers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Resolution Rate</span>
                <span className="font-medium text-indigo-600">{resolveRate}%</span>
              </div>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Recent Tickets</h2>
            {tickets.slice(0, 5).map((ticket) => (
              <Link to={`/tickets/${ticket._id}`} key={ticket._id}>
                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition mb-2">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    ticket.status === "open" ? "bg-yellow-400" :
                    ticket.status === "inprogress" ? "bg-blue-400" : "bg-green-400"
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                    <p className="text-xs text-gray-400">{ticket.customerId?.name}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[ticket.status]}`}>
                    {ticket.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Tickets Tab */}
      {activeTab === "tickets" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {/* Filter */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h2 className="text-base font-semibold text-gray-800">
              Assigned Tickets
            </h2>
            <div className="flex gap-2">
              {["all", "open", "inprogress", "closed"].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    filter === s
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {s === "all" ? "All" : s}
                </button>
              ))}
            </div>
          </div>

          {filteredTickets.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No tickets found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">Title</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Company</th>
                    <th className="pb-3 font-medium">Priority</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredTickets.map((ticket) => (
                    <tr key={ticket._id} className="hover:bg-gray-50 transition">
                      <td className="py-3">
                        <Link
                          to={`/tickets/${ticket._id}`}
                          className="font-medium text-gray-800 hover:text-indigo-600 transition"
                        >
                          {ticket.title}
                        </Link>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-green-600 text-xs font-bold">
                              {ticket.customerId?.name?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-gray-600">{ticket.customerId?.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-gray-500">
                        {ticket.vendorId?.companyName}
                      </td>
                      <td className="py-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${priorityColors[ticket.priority]}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[ticket.status]}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="py-3 text-gray-500 text-xs">
                        {new Date(ticket.createdAt).toLocaleDateString("en-PK", {
                          day: "numeric", month: "short", year: "numeric"
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Customers Tab */}
      {activeTab === "customers" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            Customers Served
          </h2>
          {uniqueCustomers.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No customers found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Email</th>
                    <th className="pb-3 font-medium text-center">Tickets</th>
                    <th className="pb-3 font-medium text-center">Resolved</th>
                    <th className="pb-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {uniqueCustomers.map((customer) => {
                    const customerTickets = tickets.filter(
                      t => t.customerId?._id === customer._id
                    );
                    const resolved = customerTickets.filter(t => t.status === "closed");
                    return (
                      <tr key={customer._id} className="hover:bg-gray-50 transition">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-green-600 font-bold text-sm">
                                {customer.name?.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <span className="font-medium text-gray-800">{customer.name}</span>
                          </div>
                        </td>
                        <td className="py-4 text-gray-500">{customer.email}</td>
                        <td className="py-4 text-center">
                          <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-medium">
                            {customerTickets.length}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                            {resolved.length}
                          </span>
                        </td>
                        <td className="py-4">
                          <Link
                            to={`/admin/customers/${customer._id}`}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5 rounded-lg transition"
                          >
                            View Profile
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default StaffDetail;