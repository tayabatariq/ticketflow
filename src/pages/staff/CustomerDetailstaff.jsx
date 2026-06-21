import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { getMyCustomerDetail } from "../../services/customerService.js";
import Layout from "../../components/Layout.jsx";

const CustomerDetailstaff = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomerDetail();
  }, [customerId]);

  const fetchCustomerDetail = async () => {
    try {
      setLoading(true);
      const res = await getMyCustomerDetail(customerId);
      setCustomer(res.data.customer);
      setTickets(res.data.tickets || []);
      setStats(res.data.stats || {});
    } catch (error) {
      toast.error(error.response?.data?.message || "Customer load nahi hua");
      navigate("/staff/customers");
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
        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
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

  if (!customer) return null;

  return (
     <Layout>
    <div className="p-8 min-h-screen bg-gray-50">
      {/* Back Button */}
      <button
        onClick={() => navigate("/staff/customers")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
      >
        <i className="ri-arrow-left-line text-xl"></i>
        <span className="font-medium">Back to Customers</span>
      </button>

      {/* Customer Profile Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-6">
          {customer.profileImage ? (
            <img
              src={customer.profileImage}
              alt={customer.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-gray-100"
            />
          ) : (
            <div className="w-24 h-24 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-3xl font-bold">
              {customer.name?.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">
              {customer.name}
            </h1>
            <p className="text-gray-600 mt-1 flex items-center gap-2">
              <i className="ri-mail-line"></i>
              {customer.email}
            </p>
            <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
              <i className="ri-calendar-line"></i>
              Joined: {new Date(customer.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          <Link
            to="/chat"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium flex items-center gap-2 transition"
          >
            <i className="ri-chat-3-line"></i>
            Start Chat
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-gray-900">{stats.total || 0}</p>
          <p className="text-gray-600 text-sm mt-1">Total Tickets</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-yellow-600">
            {stats.open || 0}
          </p>
          <p className="text-gray-600 text-sm mt-1">Open</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-blue-600">
            {stats.inProgress || 0}
          </p>
          <p className="text-gray-600 text-sm mt-1">In Progress</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-green-600">
            {stats.closed || 0}
          </p>
          <p className="text-gray-600 text-sm mt-1">Closed</p>
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            Assigned Tickets ({tickets.length})
          </h2>
        </div>

        {tickets.length === 0 ? (
          <div className="p-12 text-center">
            <i className="ri-ticket-line text-6xl text-gray-300"></i>
            <p className="text-gray-500 mt-4">No tickets found</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {tickets.map((ticket) => (
              <Link
                key={ticket._id}
                to={`/tickets/${ticket._id}`}
                className="flex items-center justify-between p-6 hover:bg-gray-50 transition group"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition">
                      {ticket.title}
                    </h3>
                    {getPriorityBadge(ticket.priority)}
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-1">
                    {ticket.description}
                  </p>
                  <p className="text-gray-400 text-xs mt-2">
                    Created:{" "}
                    {new Date(ticket.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {getStatusBadge(ticket.status)}
                  <i className="ri-arrow-right-s-line text-2xl text-gray-400 group-hover:text-indigo-600 transition"></i>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
     </Layout>
  );
};

export default CustomerDetailstaff;