import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getVendorById } from "../../services/vendorService.js";
import { getVendorTickets } from "../../services/ticketService.js";
import { getAllUsers } from "../../services/userService.js";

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

const VendorDetail = () => {
  const { id } = useParams();
  const [vendor, setVendor] = useState(null);
  const [staff, setStaff] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vendorRes, ticketRes, usersRes] = await Promise.all([
          getVendorById(id),
          getVendorTickets(id),
          getAllUsers(),
        ]);
        setVendor(vendorRes.data.vendor);
        setTickets(ticketRes.data.tickets);

        // Grouped OR conditions properly to avoid logical issues
        const staffOnly = usersRes.data.users.filter(
          u => u.role === "staff" && (u.vendorId?._id === id || u.vendorId === id)
        );
        setStaff(staffOnly);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false); // Fixed the syntax error here
      }
    };
    fetchData();
  }, [id]);

  // Staff performance calculate karo
  const getStaffStats = (staffId) => {
    const assigned = tickets.filter(t =>
      t.assignedTo?._id === staffId || t.assignedTo === staffId
    );
    const resolved = assigned.filter(t => t.status === "closed");
    return {
      assigned: assigned.length,
      resolved: resolved.length,
      rate: assigned.length > 0
        ? Math.round((resolved.length / assigned.length) * 100)
        : 0,
    };
  };

  // Unique customers
  const uniqueCustomers = [...new Map(
    tickets.map(t => [t.customerId?._id, t.customerId])
  ).values()].filter(Boolean);

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  if (!vendor) return (
    <Layout>
      <p className="text-center text-gray-400 py-16">Vendor not found</p>
    </Layout>
  );

  return (
    <Layout>
      {/* Back */}
      <Link
        to="/admin/vendors"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Vendors
      </Link>

      {/* Vendor Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="h-24 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-4 flex-wrap gap-4">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg border-4 border-white">
                <span className="text-white text-3xl font-bold">
                  {vendor.companyName?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="mb-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-bold text-gray-800">{vendor.companyName}</h1>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    vendor.isApproved
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {vendor.isApproved ? "Approved" : "Pending"}
                  </span>
                </div>
                <p className="text-gray-500 text-sm">{vendor.email}</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center gap-6 mb-2">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{staff.length}</p>
                <p className="text-xs text-gray-400">Staff</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{tickets.length}</p>
                <p className="text-xs text-gray-400">Tickets</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{uniqueCustomers.length}</p>
                <p className="text-xs text-gray-400">Customers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {tickets.filter(t => t.status === "closed").length}
                </p>
                <p className="text-xs text-gray-400">Resolved</p>
              </div>
            </div>
          </div>

          {/* Admin Info */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 w-fit">
            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-indigo-600 font-bold text-sm">
                {vendor.adminId?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-xs text-gray-400">Company Admin</p>
              <p className="text-sm font-medium text-gray-700">{vendor.adminId?.name}</p>
              <p className="text-xs text-gray-400">{vendor.adminId?.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { key: "overview", label: "Overview" },
          { key: "staff", label: `Staff (${staff.length})` },
          { key: "customers", label: `Customers (${uniqueCustomers.length})` },
          { key: "tickets", label: `Tickets (${tickets.length})` },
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

          {/* Ticket Breakdown */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Ticket Overview</h2>
            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                { label: "Open", count: tickets.filter(t => t.status === "open").length, color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
                { label: "In Progress", count: tickets.filter(t => t.status === "inprogress").length, color: "bg-blue-50 text-blue-600 border-blue-100" },
                { label: "Closed", count: tickets.filter(t => t.status === "closed").length, color: "bg-green-50 text-green-600 border-green-100" },
              ].map((s) => (
                <div key={s.label} className={`text-center p-3 rounded-xl border ${s.color}`}>
                  <p className="text-2xl font-bold">{s.count}</p>
                  <p className="text-xs font-medium mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Resolution Rate */}
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                <span>Resolution Rate</span>
                <span className="font-medium text-gray-700">
                  {tickets.length > 0
                    ? Math.round((tickets.filter(t => t.status === "closed").length / tickets.length) * 100)
                    : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{
                    width: tickets.length > 0
                      ? `${Math.round((tickets.filter(t => t.status === "closed").length / tickets.length) * 100)}%`
                      : "0%"
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Recent Tickets</h2>
            {tickets.slice(0, 4).map((ticket) => (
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
                  <span className={`text-xs px-2 py-0.5 rounded-full ${priorityColors[ticket.priority]}`}>
                    {ticket.priority}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Staff Tab */}
      {activeTab === "staff" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Staff Members</h2>
          {staff.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No staff members found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">Staff Member</th>
                    <th className="pb-3 font-medium">Email</th>
                    <th className="pb-3 font-medium text-center">Assigned</th>
                    <th className="pb-3 font-medium text-center">Resolved</th>
                    <th className="pb-3 font-medium">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {staff.map((member) => {
                    const stats = getStaffStats(member._id);
                    return (
                      <tr key={member._id} className="hover:bg-gray-50 transition">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            {member.profileImage ? (
                              <img src={member.profileImage} alt={member.name}
                                className="w-9 h-9 rounded-full object-cover" />
                            ) : (
                              <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center">
                                <span className="text-orange-600 font-bold text-sm">
                                  {member.name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                            )}
                            <span className="font-medium text-gray-800">{member.name}</span>
                          </div>
                        </td>
                        <td className="py-4 text-gray-500">{member.email}</td>
                        <td className="py-4 text-center">
                          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                            {stats.assigned}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                            {stats.resolved}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-100 rounded-full h-2">
                              <div
                                className="bg-indigo-500 h-2 rounded-full"
                                style={{ width: `${stats.rate}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-500 w-8">{stats.rate}%</span>
                          </div>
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

      {/* Customers Tab */}
      {activeTab === "customers" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Customers</h2>
          {uniqueCustomers.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No customers found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Email</th>
                    <th className="pb-3 font-medium text-center">Total Tickets</th>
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

      {/* Tickets Tab */}
      {activeTab === "tickets" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">All Tickets</h2>
          {tickets.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No tickets found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-medium">Title</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Assigned To</th>
                    <th className="pb-3 font-medium">Priority</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {tickets.map((ticket) => (
                    <tr key={ticket._id} className="hover:bg-gray-50 transition">
                      <td className="py-3">
                        <Link
                          to={`/tickets/${ticket._id}`}
                          className="font-medium text-gray-800 hover:text-indigo-600 transition"
                        >
                          {ticket.title}
                        </Link>
                      </td>
                      <td className="py-3 text-gray-500">{ticket.customerId?.name}</td>
                      <td className="py-3 text-gray-500">
                        {ticket.assignedTo?.name || (
                          <span className="text-gray-300">Unassigned</span>
                        )}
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
    </Layout>
  );
};

export default VendorDetail;