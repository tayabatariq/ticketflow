import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { getStaffDetailForVendor } from "../../services/vendorService.js";
import Layout from "../../components/Layout.jsx";

const StaffDetailvendor = () => {
  const { staffId } = useParams();
  const navigate = useNavigate();
  const [staff, setStaff] = useState(null);
  const [stats, setStats] = useState({});
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedCustomer, setExpandedCustomer] = useState(null);

  useEffect(() => {
    fetchStaffDetail();
  }, [staffId]);

  const fetchStaffDetail = async () => {
    try {
      setLoading(true);
      const res = await getStaffDetailForVendor(staffId);
      setStaff(res.data.staff);
      setStats(res.data.stats || {});
      setCustomers(res.data.customers || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Staff detail load nahi hua");
      navigate("/vendor/staff");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      open: "bg-yellow-100 text-yellow-700",
      inprogress: "bg-blue-100 text-blue-700",
      closed: "bg-green-100 text-green-700",
    };
    const labels = {
      open: "Open",
      inprogress: "In Progress",
      closed: "Closed",
    };
    return (
      <span
        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
          styles[status] || "bg-gray-100 text-gray-700"
        }`}
      >
        {labels[status] || status}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: "bg-red-100 text-red-700",
      medium: "bg-orange-100 text-orange-700",
      low: "bg-gray-100 text-gray-700",
    };
    return (
      <span
        className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
          styles[priority] || "bg-gray-100 text-gray-700"
        }`}
      >
        {priority?.toUpperCase()}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!staff) return null;

  return (
      <Layout>

    <div className="p-8 min-h-screen bg-gray-50">
      {/* Back Button */}
      <button
        onClick={() => navigate("/vendor/staff")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
      >
        <i className="ri-arrow-left-line text-xl"></i>
        <span className="font-medium">Back to Manage Staff</span>
      </button>

      {/* Staff Profile Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-6">
          {staff.profileImage ? (
            <img
              src={staff.profileImage}
              alt={staff.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-gray-100"
            />
          ) : (
            <div className="w-24 h-24 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center text-3xl font-bold">
              {staff.name?.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">{staff.name}</h1>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full">
                STAFF
              </span>
            </div>
            <p className="text-gray-600 mt-1 flex items-center gap-2">
              <i className="ri-mail-line"></i>
              {staff.email}
            </p>
            <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
              <i className="ri-calendar-line"></i>
              Joined:{" "}
              {new Date(staff.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {/* Resolution Rate Badge */}
          <div className="text-center">
            <p className="text-gray-500 text-xs uppercase">Resolution Rate</p>
            <p
              className={`text-4xl font-bold mt-1 ${
                stats.resolutionRate >= 70
                  ? "text-green-600"
                  : stats.resolutionRate >= 40
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {stats.resolutionRate}%
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <i className="ri-user-line text-2xl text-purple-600"></i>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalCustomers || 0}
              </p>
              <p className="text-gray-600 text-xs mt-0.5">Customers</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <i className="ri-ticket-line text-2xl text-indigo-600"></i>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalTickets || 0}
              </p>
              <p className="text-gray-600 text-xs mt-0.5">Total Tickets</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-yellow-600">
            {stats.openTickets || 0}
          </p>
          <p className="text-gray-600 text-sm mt-1">Open</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-blue-600">
            {stats.inProgressTickets || 0}
          </p>
          <p className="text-gray-600 text-sm mt-1">In Progress</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-green-600">
            {stats.closedTickets || 0}
          </p>
          <p className="text-gray-600 text-sm mt-1">Closed</p>
        </div>
      </div>

      {/* Customers Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            Customers Under This Staff ({customers.length})
          </h2>
          <span className="text-sm text-gray-500">
            Click on a customer to view their tickets
          </span>
        </div>

        {customers.length === 0 ? (
          <div className="p-12 text-center">
            <i className="ri-user-search-line text-6xl text-gray-300"></i>
            <p className="text-gray-500 mt-4 text-lg">
              Is staff ko abhi koi customer assign nahi hua
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {customers.map((customer) => (
              <div key={customer._id}>
                {/* Customer Row */}
                <div
                  onClick={() =>
                    setExpandedCustomer(
                      expandedCustomer === customer._id ? null : customer._id
                    )
                  }
                  className="flex items-center justify-between p-6 hover:bg-gray-50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {customer.profileImage ? (
                      <img
                        src={customer.profileImage}
                        alt={customer.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                        {customer.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {customer.name}
                      </h3>
                      <p className="text-gray-600 text-sm">{customer.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* Ticket Count Badges */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">
                        {customer.totalTickets}
                      </span>
                      <span className="text-xs text-gray-500">tickets</span>
                    </div>

                    <div className="flex gap-2">
                      {customer.openTickets > 0 && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                          {customer.openTickets} Open
                        </span>
                      )}
                      {customer.inProgressTickets > 0 && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                          {customer.inProgressTickets} In Progress
                        </span>
                      )}
                      {customer.closedTickets > 0 && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          {customer.closedTickets} Closed
                        </span>
                      )}
                    </div>

                    <i
                      className={`ri-arrow-down-s-line text-2xl text-gray-400 transition-transform ${
                        expandedCustomer === customer._id ? "rotate-180" : ""
                      }`}
                    ></i>
                  </div>
                </div>

                {/* Expanded Tickets List */}
                {expandedCustomer === customer._id && (
                  <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-3">
                      Tickets ({customer.tickets.length})
                    </p>
                    <div className="space-y-2">
                      {customer.tickets.map((ticket) => (
                        <Link
                          key={ticket._id}
                          to={`/tickets/${ticket._id}`}
                          className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:shadow-sm transition group"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-gray-900 group-hover:text-indigo-600 transition">
                                {ticket.title}
                              </h4>
                              {getPriorityBadge(ticket.priority)}
                            </div>
                            <p className="text-gray-500 text-sm line-clamp-1">
                              {ticket.description}
                            </p>
                            <p className="text-gray-400 text-xs mt-1">
                              {new Date(ticket.createdAt).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                }
                              )}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            {getStatusBadge(ticket.status)}
                            <i className="ri-arrow-right-s-line text-xl text-gray-400 group-hover:text-indigo-600 transition"></i>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
      </Layout>

  );
};

export default StaffDetailvendor;