import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import { getUserById, deleteUser, updateUser, getCustomerTickets } from "../../services/userService.js";
import { getMessages } from "../../services/messageService.js";
import { toast } from "react-hot-toast";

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

const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State Management
  const [customer, setCustomer] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msgLoading, setMsgLoading] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState({ name: "", email: "" });
  const [editLoading, setEditLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch Customer & Tickets Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, ticketRes] = await Promise.all([
          getUserById(id),
          getCustomerTickets(id),
        ]);
        setCustomer(userRes.data.user);
        setTickets(ticketRes.data.tickets);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load customer details");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Handle Ticket Click to view messages
  const handleTicketClick = async (ticket) => {
    setSelectedTicket(ticket);
    setMsgLoading(true);
    try {
      const res = await getMessages(ticket._id);
      setMessages(res.data.messages);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load messages");
    } finally {
      setMsgLoading(false);
    }
  };

  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-PK", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Loading Screen
  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  // Not Found Screen
  if (!customer) return (
    <Layout>
      <p className="text-center text-gray-400 py-16">Customer not found</p>
    </Layout>
  );

  return (
    <Layout>
      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800">Edit Customer</h2>
              <button
                onClick={() => setEditModal(false)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setEditLoading(true);
                try {
                  await updateUser(id, editData);
                  setCustomer({ ...customer, ...editData });
                  toast.success("Customer updated successfully!");
                  setEditModal(false);
                } catch (error) {
                  toast.error("Failed to update customer");
                } finally {
                  setEditLoading(false);
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    required
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    required
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditModal(false)}
                  className="flex-1 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editLoading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-medium transition disabled:opacity-50"
                >
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Back button */}
      <Link
        to="/admin/customers"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Customers
      </Link>

      {/* Customer Info Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-md shrink-0">
              <span className="text-white text-2xl font-bold">
                {customer.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-xl font-bold text-gray-800">{customer.name}</h1>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  customer.isVerified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }`}>
                  {customer.isVerified ? "Verified" : "Unverified"}
                </span>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                  Customer
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-1">{customer.email}</p>
              <p className="text-gray-400 text-xs mt-0.5">
                Joined {new Date(customer.createdAt).toLocaleDateString("en-PK", {
                  day: "numeric", month: "long", year: "numeric"
                })}
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="hidden sm:flex items-center gap-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">{tickets.length}</p>
              <p className="text-xs text-gray-400">Total Tickets</p>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {tickets.filter(t => t.status === "open").length}
              </p>
              <p className="text-xs text-gray-400">Open</p>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {tickets.filter(t => t.status === "closed").length}
              </p>
              <p className="text-xs text-gray-400">Resolved</p>
            </div>
          </div>
        </div>

        {/* Action Buttons (Correctly Placed Inside Card) */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-gray-100">
          <button
            onClick={() => {
              setEditData({ name: customer.name, email: customer.email });
              setEditModal(true);
            }}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-xl transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit Customer
          </button>
          
          <button
            onClick={async () => {
              if (!window.confirm("Are you sure? This customer and all their data will be deleted!")) return;
              setDeleteLoading(true);
              try {
                await deleteUser(id);
                toast.success("Customer deleted successfully!");
                navigate("/admin/customers");
              } catch (error) {
                toast.error("Failed to delete customer");
              } finally {
                setDeleteLoading(false);
              }
            }}
            disabled={deleteLoading}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-xl transition disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            {deleteLoading ? "Deleting..." : "Delete Customer"}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tickets List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            Tickets ({tickets.length})
          </h2>

          {tickets.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm">No tickets found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.map((ticket) => (
                <div
                  key={ticket._id}
                  onClick={() => handleTicketClick(ticket)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition ${
                    selectedTicket?._id === ticket._id
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 text-sm truncate">
                        {ticket.title}
                      </p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        {ticket.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 items-end shrink-0">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[ticket.status]}`}>
                        {ticket.status}
                      </span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${priorityColors[ticket.priority]}`}>
                        {ticket.priority}
                      </span>
                    </div>
                  </div>

                  {/* Ticket meta */}
                  <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs text-gray-500">
                    <div>
                      <span className="text-gray-400">Company: </span>
                      <span className="font-medium text-gray-600">
                        {ticket.vendorId?.companyName || "N/A"}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Staff: </span>
                      <span className="font-medium text-gray-600">
                        {ticket.assignedTo?.name || "Unassigned"}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-400">Date: </span>
                      <span className="font-medium text-gray-600">
                        {new Date(ticket.createdAt).toLocaleDateString("en-PK", {
                          day: "numeric", month: "short", year: "numeric"
                        })}
                      </span>
                    </div>
                  </div>

                  {selectedTicket?._id === ticket._id && (
                    <p className="text-xs text-indigo-500 mt-2 font-medium">
                      Viewing conversation →
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Conversation Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col" style={{ height: "600px" }}>
          {!selectedTicket ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="font-medium text-gray-600">Select a ticket</p>
              <p className="text-gray-400 text-sm mt-1">
                Click any ticket on the left to view the full conversation
              </p>
            </div>
          ) : (
            <>
              {/* Conversation Header */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">
                      {selectedTicket.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[selectedTicket.status]}`}>
                        {selectedTicket.status}
                      </span>
                      <span className="text-xs text-gray-400">
                        {selectedTicket.vendorId?.companyName}
                      </span>
                      {selectedTicket.assignedTo && (
                        <span className="text-xs text-gray-400">
                          Staff: {selectedTicket.assignedTo.name}
                        </span>
                      )}
                    </div>
                  </div>
                  <Link
                    to={`/tickets/${selectedTicket._id}`}
                    className="text-xs text-indigo-600 hover:underline whitespace-nowrap"
                  >
                    Open ticket →
                  </Link>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {msgLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full">
                    <p className="text-gray-400 text-sm">No messages in this ticket</p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isCustomer = msg.senderId?.role === "customer";
                    return (
                      <div
                        key={msg._id}
                        className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`max-w-xs flex flex-col ${isCustomer ? "items-end" : "items-start"}`}>
                          <div className={`flex items-center gap-2 mb-1 ${isCustomer ? "flex-row-reverse" : ""}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              isCustomer ? "bg-green-500 text-white" : "bg-orange-500 text-white"
                            }`}>
                              {msg.senderId?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-xs text-gray-500">{msg.senderId?.name}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              isCustomer ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                            }`}>
                              {msg.senderId?.role}
                            </span>
                          </div>

                          <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                            isCustomer ? "bg-green-500 text-white rounded-tr-sm" : "bg-gray-100 text-gray-800 rounded-tl-sm"
                          }`}>
                            {msg.message}
                          </div>

                          <span className="text-xs text-gray-400 mt-1 px-1">
                            {formatTime(msg.createdAt)}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default CustomerDetail;