import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import {
  getTicketById,
  updateTicketStatus,
  assignTicket,
} from "../../services/ticketService.js";
import { getMyStaff } from "../../services/vendorService.js";
import { sendMessage, getMessages } from "../../services/messageService.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { toast } from "react-hot-toast";
import socket from "../../services/socket.js";

const statusColors = {
  open: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  inprogress: "bg-blue-100 text-blue-700 border border-blue-200",
  closed: "bg-green-100 text-green-700 border border-green-200",
};

const priorityColors = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-orange-100 text-orange-600",
  high: "bg-red-100 text-red-600",
};

const roleColors = {
  superadmin: "bg-purple-100 text-purple-700",
  vendor: "bg-blue-100 text-blue-700",
  staff: "bg-orange-100 text-orange-700",
  customer: "bg-green-100 text-green-700",
};

const TicketDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [staff, setStaff] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const fetchTicket = async () => {
    try {
      const res = await getTicketById(id);
      setTicket(res.data.ticket);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await getMessages(id);
      setMessages(res.data.messages);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const init = async () => {
      await fetchTicket();
      await fetchMessages();
      if (user?.role === "vendor") {
        const res = await getMyStaff();
        setStaff(res.data.staff);
      }
      setLoading(false);
    };
    init();

    socket.connect();
    socket.emit("user_online", user?._id);
    socket.emit("join_ticket", id);

    socket.on("receive_message", (data) => {
      if (data.senderId?._id === user?._id || data.senderId === user?._id) return;
      
      setMessages((prev) => {
        const exists = prev.find((m) => m._id === data._id);
        if (exists) return prev;
        return [...prev, data];
      });
    });

    socket.on("online_users", (users) => {
      setOnlineUsers(users);
    });

    socket.on("user_typing", (data) => {
      setTypingUser(data.name);
      setIsTyping(true);
    });

    socket.on("user_stop_typing", () => {
      setIsTyping(false);
      setTypingUser("");
    });

    return () => {
      socket.off("receive_message");
      socket.off("online_users");
      socket.off("user_typing");
      socket.off("user_stop_typing");
      socket.disconnect();
    };
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleTyping = (e) => {
    setNewMessage(e.target.value);

    socket.emit("typing", {
      ticketId: id,
      userId: user?._id,
      name: user?.name,
    });

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop_typing", { ticketId: id });
    }, 1500);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setSending(true);

    socket.emit("stop_typing", { ticketId: id });

    try {
      const res = await sendMessage(id, newMessage);
      const savedMsg = res.data.data;

      setMessages((prev) => {
        const exists = prev.find((m) => m._id === savedMsg._id);
        if (exists) return prev;
        return [...prev, savedMsg];
      });

      socket.emit("send_message", {
        ...savedMsg,
        ticketId: id,
      });

      setNewMessage("");
    } catch (error) {
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const handleStatusUpdate = async (status) => {
    try {
      await updateTicketStatus(id, status);
      toast.success("Status updated successfully!");
      fetchTicket();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleAssign = async () => {
    if (!selectedStaff) return toast.error("Please select a staff member!");
    try {
      await assignTicket(id, selectedStaff);
      toast.success("Ticket assigned successfully!");
      fetchTicket();
    } catch (error) {
      toast.error("Failed to assign ticket");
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

  const isUserOnline = (userId) => onlineUsers.includes(userId);

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  if (!ticket) return (
    <Layout>
      <p className="text-center text-gray-400 py-16">Ticket not found</p>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-4xl">
        {/* Ticket Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-xl font-bold text-gray-800">{ticket.title}</h1>
              <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                {ticket.description}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[ticket.status]}`}>
              {ticket.status}
            </span>
          </div>

          {/* Attachment (Fixed Part) */}
          {ticket.attachment && (
            <div className="mt-4 pt-4 border-t border-gray-50">
              <p className="text-gray-400 text-xs mb-2">Attachment</p>
              {ticket.attachment.match(/\.(jpg|jpeg|png|webp)$/i) ? (
                <a href={ticket.attachment} target="_blank" rel="noreferrer">
                  <img
                    src={ticket.attachment}
                    alt="Attachment"
                    className="w-40 h-40 object-cover rounded-xl border border-gray-200 hover:opacity-80 transition"
                  />
                </a>
              ) : (
                <a
                  href={ticket.attachment}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 hover:bg-gray-100 transition w-fit"
                >
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm text-gray-700 font-medium">View Attachment</span>
                </a>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-50">
            <div>
              <p className="text-gray-400 text-xs mb-1">Customer</p>
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${isUserOnline(ticket.customerId?._id) ? "bg-green-400" : "bg-gray-300"}`}></div>
                <p className="font-medium text-gray-700 text-sm">{ticket.customerId?.name}</p>
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-1">Company</p>
              <p className="font-medium text-gray-700 text-sm">{ticket.vendorId?.companyName}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-1">Priority</p>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${priorityColors[ticket.priority]}`}>
                {ticket.priority}
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-1">Assigned To</p>
              <div className="flex items-center gap-1.5">
                {ticket.assignedTo && (
                  <div className={`w-2 h-2 rounded-full ${isUserOnline(ticket.assignedTo?._id) ? "bg-green-400" : "bg-gray-300"}`}></div>
                )}
                <p className="font-medium text-gray-700 text-sm">{ticket.assignedTo?.name || "Unassigned"}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Conversation Panel */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col" style={{ height: "520px" }}>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-gray-800">Conversation</h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  {messages.length} message{messages.length !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-green-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600 font-medium">{onlineUsers.length} online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-sm font-medium">No messages yet</p>
                  <p className="text-gray-300 text-xs mt-1">Start the conversation below</p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isMe = msg.senderId?._id === user?._id || msg.senderId === user?._id;
                  return (
                    <div key={msg._id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-xs lg:max-w-sm flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                        <div className={`flex items-center gap-2 mb-1 ${isMe ? "flex-row-reverse" : ""}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isMe ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                            {msg.senderId?.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs text-gray-500">{isMe ? "You" : msg.senderId?.name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${roleColors[msg.senderId?.role] || "bg-gray-100"}`}>
                            {msg.senderId?.role}
                          </span>
                        </div>
                        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isMe ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-gray-100 text-gray-800 rounded-tl-sm"}`}>
                          {msg.message}
                        </div>
                        <span className="text-xs text-gray-400 mt-1 px-1">{formatTime(msg.createdAt)}</span>
                      </div>
                    </div>
                  );
                })
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400 mb-1 px-1">{typingUser} is typing...</span>
                    <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={handleTyping}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={sending || !newMessage.trim()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition disabled:opacity-50"
                >
                  {sending ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Panel */}
          <div className="space-y-4">
            {user?.role === "vendor" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h2 className="text-sm font-semibold text-gray-800 mb-3">Assign to Staff</h2>
                <select
                  value={selectedStaff}
                  onChange={(e) => setSelectedStaff(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
                >
                  <option value="">Select staff member</option>
                  {staff.map((s) => (
                    <option key={s._id} value={s._id}>{s.name}</option>
                  ))}
                </select>
                <button onClick={handleAssign} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-sm font-medium transition">
                  Assign Ticket
                </button>
              </div>
            )}

            {(user?.role === "staff" || user?.role === "vendor") && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h2 className="text-sm font-semibold text-gray-800 mb-3">Update Status</h2>
                <div className="space-y-2">
                  {["open", "inprogress", "closed"].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(status)}
                      disabled={ticket.status === status}
                      className={`w-full py-2.5 rounded-xl text-sm font-medium transition ${
                        ticket.status === status
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : status === "closed"
                          ? "bg-green-500 hover:bg-green-600 text-white"
                          : status === "inprogress"
                          ? "bg-blue-500 hover:bg-blue-600 text-white"
                          : "bg-yellow-500 hover:bg-yellow-600 text-white"
                      }`}
                    >
                      {ticket.status === status ? `Current: ${status}` : `Mark as ${status}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ticket Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Ticket Info</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Created</span>
                  <span className="text-gray-700 font-medium text-xs">
                    {new Date(ticket.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Updated</span>
                  <span className="text-gray-700 font-medium text-xs">
                    {new Date(ticket.updatedAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Messages</span>
                  <span className="text-gray-700 font-medium">{messages.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Status</span>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[ticket.status]}`}>
                    {ticket.status}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Online Now</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-gray-700 font-medium text-xs">{onlineUsers.length} user{onlineUsers.length !== 1 ? "s" : ""}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TicketDetail;