import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are TicketFlow Assistant — an expert support bot for TicketFlow, a multi-vendor customer support platform. Always respond in English. Be concise, professional, and helpful.

PLATFORM OVERVIEW:
TicketFlow is a centralized support platform where multiple companies (vendors) manage customer support operations with role-based access control, real-time chat, and automated workflows.

ROLES & PERMISSIONS:
- Super Admin: Full platform control — approve/reject vendor registrations, add/edit/delete vendors and staff, monitor ALL tickets across ALL companies, view platform-wide analytics
- Vendor (Company Admin): Manage support staff team, assign tickets to staff members, track staff performance and resolution rates, view company-specific ticket analytics
- Staff (Support Agent): View and manage only assigned tickets, update ticket status (Open → In Progress → Closed), live chat with customers in real-time
- Customer: Register and submit support tickets, track ticket status in real-time, live chat with support staff, receive automated email when ticket is resolved

TICKET LIFECYCLE:
1. Customer submits ticket (status: Open)
2. Vendor assigns ticket to a staff member (status: Assigned)
3. Staff starts working (status: In Progress)
4. Staff resolves issue (status: Closed) → automated email sent to customer via Nodemailer

TECH STACK:
- Frontend: React.js, Tailwind CSS, React Router, Context API
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose ODM
- Auth: JWT (JSON Web Tokens) with role-based authorization
- Real-time: Socket.io for live chat and notifications
- Email: Nodemailer for automated emails
- File Upload: Multer for ticket attachments
- Security: bcryptjs for password hashing

SECURITY FEATURES:
- JWT authentication with role-based authorization on every API route
- Email verification required on registration
- Password hashing with bcryptjs
- Multi-tenant data isolation — vendors can NEVER access each other's data
- Protected routes on frontend using ProtectedRoute component

KEY WORKFLOWS:
1. Vendor Registration: Vendor registers → Super Admin reviews → Approves or Rejects → Vendor gets notified
2. Ticket Flow: Customer creates ticket → Vendor assigns to staff → Staff chats & resolves → Customer gets email
3. Real-time Chat: Socket.io rooms scoped per ticket — customer and assigned staff chat live
4. Staff Management: Vendor adds/removes staff, monitors their performance metrics and resolution rates

COMMON QUESTIONS & ANSWERS:
- How to submit a ticket: Login as customer → Dashboard → Create Ticket → Fill title, description, priority → Submit
- How to assign ticket: Login as vendor → Tickets → Select ticket → Choose staff from dropdown → Assign
- How to update ticket status: Login as staff → My Tickets → Open ticket → Click status button (In Progress / Closed)
- How to approve vendor: Login as Super Admin → Vendors → Find pending vendor → Click Approve
- How to add staff: Login as vendor → Manage Staff → Add Staff → Enter name and email
- Real-time chat: Automatically available on every ticket detail page for customer and assigned staff
- Email notifications: Automatically sent when ticket status changes to Closed

Always answer questions specifically about TicketFlow. If asked about general programming, relate it back to TicketFlow's tech stack. Be helpful, accurate, and professional.`;

const QUICK_QUESTIONS = [
  { icon: "🎫", text: "How to submit a ticket?" },
  { icon: "👥", text: "How to assign ticket to staff?" },
  { icon: "✅", text: "How to approve a vendor?" },
  { icon: "💬", text: "How does real-time chat work?" },
  { icon: "🔐", text: "How does authentication work?" },
  { icon: "📊", text: "What analytics are available?" },
];

const TypingDots = () => (
  <div className="flex items-center gap-1.5 px-4 py-3.5">
    {[0, 160, 320].map((d) => (
      <span
        key={d}
        className="block w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
        style={{ animationDelay: `${d}ms`, animationDuration: "1s" }}
      />
    ))}
  </div>
);

const BotAvatar = () => (
  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shrink-0 shadow-md">
    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  </div>
);

function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {!isUser && <BotAvatar />}
      <div className={`flex flex-col gap-1 max-w-[80%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`px-4 py-3 text-sm leading-relaxed rounded-2xl ${
            isUser
              ? "bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-200"
              : "bg-white text-gray-700 rounded-tl-none border border-gray-100 shadow-sm"
          }`}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {msg.content}
        </div>
        <span className="text-[10px] text-gray-400 px-1">
          {new Date(msg.ts).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </div>
  );
}

export default function TicketFlowChatbot() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState("home"); // "home" | "chat"
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [msgCount, setMsgCount] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setHasUnread(false);
      setMsgCount(0);
    }
  }, [open]);

  useEffect(() => {
    if (view === "chat") {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [view]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

 const callAPI = async (msgs) => {
  const response = await fetch("https://ticketflow-backend-one.vercel.app/api/chatbot/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: msgs.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data.reply;
};

  const sendMessage = async (text) => {
    const content = text || input.trim();
    if (!content || loading) return;

    const userMsg = { role: "user", content, ts: Date.now() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    setView("chat");

    try {
      const reply = await callAPI(newMsgs);
      const botMsg = { role: "assistant", content: reply, ts: Date.now() };
      setMessages((prev) => [...prev, botMsg]);
      if (!open) {
        setHasUnread(true);
        setMsgCount((c) => c + 1);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Connection error. Please check your internet and try again.", ts: Date.now() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const resetChat = () => {
    setMessages([]);
    setView("home");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700&display=swap');
        .tf-widget * { box-sizing: border-box; }
        .tf-scrollbar::-webkit-scrollbar { width: 4px; }
        .tf-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .tf-scrollbar::-webkit-scrollbar-thumb { background: #e0e7ff; border-radius: 99px; }
        @keyframes tf-slide-up {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }
        @keyframes tf-fade-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .tf-open  { animation: tf-slide-up 0.28s cubic-bezier(.22,.68,0,1.2) forwards; }
        .tf-msg   { animation: tf-fade-in 0.2s ease forwards; }
        .tf-quick:hover { transform: translateX(3px); }
        .tf-quick { transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease; }
        .tf-btn-pulse { box-shadow: 0 0 0 0 rgba(99,102,241,0.5); }
        .tf-btn-pulse:hover { box-shadow: 0 0 0 8px rgba(99,102,241,0); }
        .tf-btn-pulse { transition: box-shadow 0.4s ease, transform 0.2s ease; }
        .tf-btn-pulse:hover { transform: scale(1.08); }
      `}</style>

      {/* ── Floating trigger button ── */}
      <div className="tf-widget fixed bottom-6 right-6 z-[9999]">
        {!open && (
          <div className="absolute inset-0 rounded-full bg-indigo-400 opacity-25 animate-ping pointer-events-none" />
        )}
        <button
          onClick={() => setOpen((v) => !v)}
          className="tf-btn-pulse relative w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
          style={{
            background: open
              ? "#1e1b4b"
              : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
          }}
          aria-label="Toggle TicketFlow Assistant"
        >
          {hasUnread && !open && msgCount > 0 && (
            <span
              className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white px-1"
            >
              {msgCount}
            </span>
          )}
          <div style={{ transition: "transform 0.3s ease", transform: open ? "rotate(90deg)" : "rotate(0deg)" }}>
            {open ? (
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            )}
          </div>
        </button>
      </div>

      {/* ── Chat window ── */}
      {open && (
        <div
          className="tf-widget tf-open fixed bottom-9 right-6 z-[9998] flex flex-col overflow-hidden"
          style={{
            width: "380px",
            height: "580px",
            borderRadius: "20px",
            background: "#fff",
            boxShadow: "0 24px 64px rgba(79,70,229,0.18), 0 4px 16px rgba(0,0,0,0.08)",
            border: "1px solid rgba(224,231,255,0.8)",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 60%, #818cf8 100%)",
              padding: "16px 18px",
              flexShrink: 0,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <p style={{ fontFamily: "'Syne', sans-serif", color: "#fff", fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>
                  TicketFlow Assistant
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>
                    Online · Powered by Claude AI
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {view === "chat" && (
                  <button
                    onClick={resetChat}
                    style={{
                      background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)",
                      color: "rgba(255,255,255,0.85)", fontSize: 11, padding: "4px 10px",
                      borderRadius: 8, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.25)"}
                    onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.15)"}
                  >
                    ← Home
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-hidden flex flex-col">

            {/* HOME VIEW */}
            {view === "home" && (
              <div className="flex-1 overflow-y-auto tf-scrollbar" style={{ background: "#f8f9ff" }}>
                {/* Hero */}
                <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid #eef0ff" }}>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "#1e1b4b", lineHeight: 1.3 }}>
                    Hi there! 👋
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#6b7280", marginTop: 6, lineHeight: 1.6 }}>
                    I'm your TicketFlow guide. Ask me anything about tickets, roles, features, or how the platform works.
                  </p>
                  <button
                    onClick={() => setView("chat")}
                    style={{
                      marginTop: 14, width: "100%", padding: "11px 16px",
                      background: "linear-gradient(135deg, #4f46e5, #6366f1)",
                      color: "#fff", borderRadius: 12, border: "none",
                      fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      boxShadow: "0 4px 12px rgba(79,70,229,0.3)",
                      transition: "opacity 0.15s, transform 0.15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.92"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Start a Conversation
                  </button>
                </div>

                {/* Quick questions */}
                <div style={{ padding: "16px 20px 20px" }}>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
                    Common Questions
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {QUICK_QUESTIONS.map((q) => (
                      <button
                        key={q.text}
                        onClick={() => sendMessage(q.text)}
                        className="tf-quick"
                        style={{
                          display: "flex", alignItems: "center", gap: 10,
                          padding: "11px 14px",
                          background: "#fff", border: "1px solid #e8eaff",
                          borderRadius: 12, cursor: "pointer", textAlign: "left",
                          fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#374151",
                          boxShadow: "0 1px 3px rgba(79,70,229,0.06)",
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = "#f0f1ff";
                          e.currentTarget.style.borderColor = "#a5b4fc";
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = "#fff";
                          e.currentTarget.style.borderColor = "#e8eaff";
                        }}
                      >
                        <span style={{ fontSize: 16 }}>{q.icon}</span>
                        <span style={{ flex: 1 }}>{q.text}</span>
                        <svg style={{ width: 14, height: 14, color: "#a5b4fc", flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CHAT VIEW */}
            {view === "chat" && (
              <>
                <div
                  className="flex-1 overflow-y-auto tf-scrollbar"
                  style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 16, background: "#f8f9ff" }}
                >
                  {messages.length === 0 && (
                    <div style={{ textAlign: "center", padding: "40px 20px" }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 16,
                        background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        margin: "0 auto 12px",
                      }}>
                        <svg style={{ width: 22, height: 22, color: "#6366f1" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: "#1e1b4b" }}>Ask me anything</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
                        I know everything about TicketFlow
                      </p>
                    </div>
                  )}

                  {messages.map((msg, i) => (
                    <div key={i} className="tf-msg">
                      <MessageBubble msg={msg} />
                    </div>
                  ))}

                  {loading && (
                    <div className="tf-msg flex gap-2.5 items-start">
                      <BotAvatar />
                      <div style={{
                        background: "#fff", border: "1px solid #e8eaff",
                        borderRadius: "16px 16px 16px 4px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                      }}>
                        <TypingDots />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div style={{
                  padding: "12px 14px 14px",
                  borderTop: "1px solid #eef0ff",
                  background: "#fff",
                  flexShrink: 0,
                }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKey}
                      placeholder="Ask about TicketFlow..."
                      rows={1}
                      style={{
                        flex: 1, padding: "10px 14px",
                        border: "1.5px solid #e8eaff", borderRadius: 12,
                        fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                        color: "#1f2937", background: "#f8f9ff",
                        outline: "none", resize: "none",
                        maxHeight: 80, lineHeight: 1.5,
                        transition: "border-color 0.15s, background 0.15s",
                      }}
                      onFocus={e => {
                        e.target.style.borderColor = "#6366f1";
                        e.target.style.background = "#fff";
                        e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.08)";
                      }}
                      onBlur={e => {
                        e.target.style.borderColor = "#e8eaff";
                        e.target.style.background = "#f8f9ff";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                    <button
                      onClick={() => sendMessage()}
                      disabled={loading || !input.trim()}
                      style={{
                        width: 40, height: 40, borderRadius: 12, border: "none",
                        background: loading || !input.trim()
                          ? "#e0e7ff"
                          : "linear-gradient(135deg, #4f46e5, #6366f1)",
                        cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, transition: "all 0.2s",
                        boxShadow: loading || !input.trim() ? "none" : "0 3px 10px rgba(79,70,229,0.35)",
                      }}
                    >
                      {loading ? (
                        <div style={{
                          width: 16, height: 16, border: "2px solid #a5b4fc",
                          borderTopColor: "transparent", borderRadius: "50%",
                          animation: "spin 0.7s linear infinite",
                        }} />
                      ) : (
                        <svg style={{ width: 16, height: 16, color: loading || !input.trim() ? "#a5b4fc" : "#fff" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <p style={{ textAlign: "center", fontSize: 10, color: "#d1d5db", marginTop: 8, fontFamily: "'DM Sans', sans-serif" }}>
                    Press Enter to send · Shift+Enter for new line
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
