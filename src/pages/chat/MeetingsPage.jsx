/**
 * MeetingsPage.jsx
 * - Super Admin  → Read-only, all meetings platform-wide
 * - Vendor       → View company meetings + Create new meeting
 * - Staff        → View company meetings + Create new meeting
 *
 * Routes in App.jsx:
 *   <Route path="/admin/meetings"  element={<ProtectedRoute roles={["superadmin"]}><MeetingsPage /></ProtectedRoute>} />
 *   <Route path="/vendor/meetings" element={<ProtectedRoute roles={["vendor"]}><MeetingsPage /></ProtectedRoute>} />
 *   <Route path="/staff/meetings"  element={<ProtectedRoute roles={["staff"]}><MeetingsPage /></ProtectedRoute>} />
 */

import { useState, useEffect } from "react";
import Layout from "../../components/Layout.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { toast } from "react-hot-toast";
import api from "../../services/api.js";

// ── Icons ─────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor", style = {} }) => {
  const s = { width: size, height: size, flexShrink: 0, ...style };
  const paths = {
    calendar:   <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    clock:      <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    building:   <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    user:       <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    mail:       <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    phone:      <><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.15 9.8a2 2 0 011.99-1.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.37-1.37a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></>,
    check:      <polyline points="20 6 9 17 4 12"/>,
    chevronR:   <polyline points="9 18 15 12 9 6"/>,
    x:          <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    plus:       <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    refresh:    <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></>,
    headphones: <><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></>,
    rocket:     <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/></>,
    zap:        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    info:       <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    search:     <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
  };
  return (
    <svg width={s.width} height={s.height} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={s}>
      {paths[name]}
    </svg>
  );
};

const typeIcon = (t) => ({ support:"headphones", onboarding:"rocket", demo:"info", followup:"refresh", escalation:"zap" }[t] || "calendar");

const MEETING_TYPES = [
  { id:"support",    label:"Support Session" },
  { id:"onboarding", label:"Onboarding Call" },
  { id:"demo",       label:"Product Demo" },
  { id:"followup",   label:"Follow-up Meeting" },
  { id:"escalation", label:"Issue Escalation" },
];
const DURATIONS = ["30 min","45 min","1 hour","1.5 hours","2 hours"];
const TIME_SLOTS = [
  "09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
  "12:00 PM","12:30 PM","01:00 PM","01:30 PM","02:00 PM","02:30 PM",
  "03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM",
];

// ── Badges ────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const c = {
    pending:   ["#fffbeb","#d97706","#fde68a","Pending"],
    confirmed: ["#f0fdf4","#16a34a","#bbf7d0","Confirmed"],
    cancelled: ["#fef2f2","#dc2626","#fecaca","Cancelled"],
    completed: ["#f0f1ff","#4f46e5","#c7d2fe","Completed"],
  }[status] || ["#f3f4f6","#6b7280","#e5e7eb", status||"Pending"];
  return <span style={{ padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,background:c[0],color:c[1],border:`1px solid ${c[2]}`,fontFamily:"'DM Sans',sans-serif",whiteSpace:"nowrap" }}>{c[3]}</span>;
};

const PriorityBadge = ({ p }) => {
  const c = { high:["#fef2f2","#dc2626","#fecaca"], medium:["#fffbeb","#d97706","#fde68a"], low:["#f0fdf4","#16a34a","#bbf7d0"] }[p] || ["#f3f4f6","#6b7280","#e5e7eb"];
  return <span style={{ padding:"2px 8px",borderRadius:20,fontSize:10,fontWeight:700,background:c[0],color:c[1],border:`1px solid ${c[2]}`,fontFamily:"'DM Sans',sans-serif",textTransform:"capitalize" }}>{p}</span>;
};

// ── Detail Modal ──────────────────────────────────────────────
function DetailModal({ m, onClose, role }) {
  if (!m) return null;
  const fmtFull  = d => d ? new Date(d).toLocaleDateString("en-US",{ weekday:"long",year:"numeric",month:"long",day:"numeric" }) : "";
  const fmtShort = d => d ? new Date(d).toLocaleDateString("en-US",{ month:"short",day:"numeric",year:"numeric" }) : "";

  const Row = ({ icon, label, value }) => !value ? null : (
    <div style={{ display:"flex",gap:12,padding:"10px 0",borderBottom:"1px solid #f3f4f6",alignItems:"flex-start" }}>
      <div style={{ width:32,height:32,borderRadius:9,background:"#f0f1ff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
        <Icon name={icon} size={14} color="#6366f1" />
      </div>
      <div>
        <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",marginBottom:2,textTransform:"uppercase",letterSpacing:"0.04em",fontWeight:600 }}>{label}</p>
        <p style={{ fontSize:13,color:"#1f2937",fontFamily:"'DM Sans',sans-serif",fontWeight:500,lineHeight:1.5 }}>{value}</p>
      </div>
    </div>
  );
  const Sec = ({ t }) => <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#9ca3af",letterSpacing:"0.08em",textTransform:"uppercase",margin:"20px 0 8px" }}>{t}</p>;

  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()}
      style={{ position:"fixed",inset:0,background:"rgba(15,15,35,0.55)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:20 }}>
      <div style={{ background:"#fff",borderRadius:22,width:"100%",maxWidth:560,maxHeight:"90vh",overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 32px 80px rgba(0,0,0,0.2)" }}>
        {/* Header */}
        <div style={{ background:"linear-gradient(135deg,#4f46e5,#6366f1)",padding:"22px 24px",flexShrink:0 }}>
          <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12 }}>
            <div style={{ display:"flex",alignItems:"center",gap:12 }}>
              <div style={{ width:44,height:44,borderRadius:13,background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid rgba(255,255,255,0.25)",flexShrink:0 }}>
                <Icon name={typeIcon(m.meetingType)} size={20} color="#fff" />
              </div>
              <div>
                <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,color:"#fff",fontSize:16,lineHeight:1.3 }}>{m.title}</p>
                <p style={{ color:"rgba(255,255,255,0.7)",fontSize:12,fontFamily:"'DM Sans',sans-serif",marginTop:3 }}>
                  {MEETING_TYPES.find(t=>t.id===m.meetingType)?.label || m.meetingType}
                </p>
              </div>
            </div>
            <button onClick={onClose} style={{ background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:9,width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
              <Icon name="x" size={15} color="#fff" />
            </button>
          </div>
          <div style={{ display:"flex",gap:8,marginTop:14,flexWrap:"wrap" }}>
            <StatusBadge status={m.status} />
            <PriorityBadge p={m.priority} />
          </div>
        </div>

        {/* Body */}
        <div style={{ overflowY:"auto",padding:"4px 24px 20px",flex:1 }}>
          <Sec t="Schedule" />
          <Row icon="calendar" label="Date"     value={fmtFull(m.date)} />
          <Row icon="clock"    label="Time"     value={m.time} />
          <Row icon="clock"    label="Duration" value={m.duration} />

          <Sec t="Customer" />
          <Row icon="user"  label="Name"  value={m.customerId?.name  || m.contactName} />
          <Row icon="mail"  label="Email" value={m.customerId?.email || m.contactEmail} />
          <Row icon="phone" label="Phone" value={m.contactPhone} />

          {role === "superadmin" && (<>
            <Sec t="Company" />
            <Row icon="building" label="Company" value={m.vendorId?.companyName} />
            <Row icon="mail"     label="Email"   value={m.vendorId?.email} />
          </>)}

          {(m.description || m.agenda) && (<>
            <Sec t="Meeting Details" />
            {m.description && (
              <div style={{ marginBottom:14 }}>
                <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.04em",fontWeight:600 }}>Description</p>
                <div style={{ background:"#f8f9ff",borderRadius:12,padding:"13px 15px",fontSize:13,color:"#374151",fontFamily:"'DM Sans',sans-serif",lineHeight:1.7,border:"1px solid #e8eaff" }}>{m.description}</div>
              </div>
            )}
            {m.agenda && (
              <div>
                <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.04em",fontWeight:600 }}>Agenda</p>
                <div style={{ background:"#f8f9ff",borderRadius:12,padding:"13px 15px",fontSize:13,color:"#374151",fontFamily:"'DM Sans',sans-serif",lineHeight:1.7,border:"1px solid #e8eaff" }}>{m.agenda}</div>
              </div>
            )}
          </>)}

          <div style={{ marginTop:20,padding:"10px 14px",background:"#f8f9ff",borderRadius:10,border:"1px solid #e8eaff" }}>
            <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif" }}>Submitted on {fmtShort(m.createdAt)}</p>
          </div>
        </div>

        <div style={{ padding:"14px 24px",borderTop:"1px solid #f3f4f6",background:"#fafafa",flexShrink:0 }}>
          <button onClick={onClose} style={{ width:"100%",padding:"10px",borderRadius:12,border:"1.5px solid #e0e7ff",background:"#fff",color:"#4f46e5",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer" }}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ── Create Meeting Modal (Vendor + Staff only) ────────────────
function CreateModal({ onClose, onCreated, user }) {
  const today = new Date().toISOString().split("T")[0];
  const [customers, setCustomers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    customerId:"", meetingType:"support", date:"", time:"09:00 AM",
    duration:"30 min", title:"", description:"", agenda:"",
    contactName:"", contactEmail:"", contactPhone:"", priority:"medium",
  });

  useEffect(() => {
    // Fetch customers belonging to this vendor
    api.get("/user/customers/my")
      .then(r => setCustomers(r.data.customers || r.data.users || []))
      .catch(() => setCustomers([]));
  }, []);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.title || !form.date || !form.time || !form.meetingType) {
      return toast.error("Please fill all required fields");
    }
    setSubmitting(true);
    try {
      // Vendor/staff create meeting on behalf of their company
      await api.post("/meetings/staff-create", {
        ...form,
        notifications: { vendor: true, staff: false, admin: true },
      });
      toast.success("Meeting scheduled! Confirmation emails sent.");
      onCreated();
      onClose();
    } catch {
      toast.error("Failed to schedule meeting");
    } finally {
      setSubmitting(false);
    }
  };

  const Label = ({ text }) => (
    <label style={{ fontSize:11,fontWeight:600,color:"#6b7280",fontFamily:"'DM Sans',sans-serif",display:"block",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.04em" }}>{text}</label>
  );

  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()}
      style={{ position:"fixed",inset:0,background:"rgba(15,15,35,0.55)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:20 }}>
      <div style={{ background:"#fff",borderRadius:22,width:"100%",maxWidth:620,maxHeight:"92vh",overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 32px 80px rgba(0,0,0,0.2)" }}>

        {/* Header */}
        <div style={{ background:"linear-gradient(135deg,#4f46e5,#6366f1)",padding:"20px 24px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div>
            <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,color:"#fff",fontSize:16 }}>Schedule a Meeting</p>
            <p style={{ color:"rgba(255,255,255,0.7)",fontSize:12,fontFamily:"'DM Sans',sans-serif",marginTop:3 }}>Create a new meeting with a customer</p>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:9,width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <Icon name="x" size={15} color="#fff" />
          </button>
        </div>

        {/* Body */}
        <div style={{ overflowY:"auto",padding:"20px 24px",flex:1,display:"flex",flexDirection:"column",gap:16 }}>

          {/* Row 1: Customer + Meeting Type */}
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
            <div>
              <Label text="Customer *" />
              <select value={form.customerId} onChange={e=>set("customerId",e.target.value)}
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none" }}>
                <option value="">Select customer...</option>
                {customers.map(c=>(
                  <option key={c._id} value={c._id}>{c.name} — {c.email}</option>
                ))}
              </select>
            </div>
            <div>
              <Label text="Meeting Type *" />
              <select value={form.meetingType} onChange={e=>set("meetingType",e.target.value)}
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none" }}>
                {MEETING_TYPES.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>
          </div>

          {/* Row 2: Title */}
          <div>
            <Label text="Meeting Title *" />
            <input value={form.title} onChange={e=>set("title",e.target.value)}
              placeholder="e.g. Onboarding Session with Customer"
              style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",boxSizing:"border-box" }} />
          </div>

          {/* Row 3: Date + Time + Duration */}
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16 }}>
            <div>
              <Label text="Date *" />
              <input type="date" value={form.date} min={today} onChange={e=>set("date",e.target.value)}
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",boxSizing:"border-box" }} />
            </div>
            <div>
              <Label text="Time *" />
              <select value={form.time} onChange={e=>set("time",e.target.value)}
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none" }}>
                {TIME_SLOTS.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <Label text="Duration" />
              <select value={form.duration} onChange={e=>set("duration",e.target.value)}
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none" }}>
                {DURATIONS.map(d=><option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {/* Row 4: Contact info */}
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16 }}>
            <div>
              <Label text="Contact Name" />
              <input value={form.contactName} onChange={e=>set("contactName",e.target.value)}
                placeholder="Customer name"
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",boxSizing:"border-box" }} />
            </div>
            <div>
              <Label text="Contact Email" />
              <input type="email" value={form.contactEmail} onChange={e=>set("contactEmail",e.target.value)}
                placeholder="email@example.com"
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",boxSizing:"border-box" }} />
            </div>
            <div>
              <Label text="Phone" />
              <input value={form.contactPhone} onChange={e=>set("contactPhone",e.target.value)}
                placeholder="+92 300 0000000"
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",boxSizing:"border-box" }} />
            </div>
          </div>

          {/* Row 5: Priority */}
          <div>
            <Label text="Priority" />
            <div style={{ display:"flex",gap:10 }}>
              {["low","medium","high"].map(p => {
                const active = form.priority === p;
                const clr = p==="high"?["#fef2f2","#dc2626","#ef4444"]:p==="medium"?["#fffbeb","#d97706","#f59e0b"]:["#f0fdf4","#16a34a","#10b981"];
                return (
                  <button key={p} onClick={()=>set("priority",p)}
                    style={{ flex:1,padding:"9px 0",borderRadius:11,fontSize:12,fontWeight:600,
                      border:`1.5px solid ${active?clr[2]:"#e5e7eb"}`,
                      background:active?clr[0]:"#f9fafb",color:active?clr[1]:"#9ca3af",
                      cursor:"pointer",fontFamily:"'DM Sans',sans-serif",textTransform:"capitalize",transition:"all 0.15s" }}>
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 6: Description + Agenda */}
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
            <div>
              <Label text="Description" />
              <textarea value={form.description} onChange={e=>set("description",e.target.value)}
                rows={3} placeholder="Brief description..."
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",resize:"none",boxSizing:"border-box" }} />
            </div>
            <div>
              <Label text="Agenda / Topics" />
              <textarea value={form.agenda} onChange={e=>set("agenda",e.target.value)}
                rows={3} placeholder="Main topics to discuss..."
                style={{ width:"100%",padding:"10px 14px",border:"1.5px solid #e5e7eb",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",background:"#f9fafb",outline:"none",resize:"none",boxSizing:"border-box" }} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding:"14px 24px",borderTop:"1px solid #f3f4f6",background:"#fafafa",flexShrink:0,display:"flex",gap:10 }}>
          <button onClick={onClose}
            style={{ flex:1,padding:"11px",borderRadius:12,border:"1.5px solid #e5e7eb",background:"#fff",color:"#6b7280",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer" }}>
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={submitting}
            style={{ flex:2,padding:"11px",borderRadius:12,border:"none",
              background:submitting?"#a5b4fc":"linear-gradient(135deg,#4f46e5,#6366f1)",
              color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:13,
              cursor:submitting?"not-allowed":"pointer",
              boxShadow:"0 4px 14px rgba(79,70,229,0.3)",
              display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
            {submitting
              ? <><div style={{ width:14,height:14,border:"2px solid rgba(255,255,255,0.4)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/> Scheduling...</>
              : <><Icon name="check" size={14} color="#fff" /> Confirm Meeting</>
            }
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────
const MeetingsPage = () => {
  const { user } = useAuth();
  const role = user?.role;
  const isReadOnly = role === "superadmin";

  const [meetings,      setMeetings]      = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [detail,        setDetail]        = useState(null);
  const [showCreate,    setShowCreate]    = useState(false);
  const [filterStatus,  setFilterStatus]  = useState("all");
  const [filterType,    setFilterType]    = useState("all");
  const [search,        setSearch]        = useState("");

  const apiRoute = role === "superadmin" ? "/meetings/all" : "/meetings/vendor";

  const fetchMeetings = () => {
    setLoading(true);
    api.get(apiRoute)
      .then(r => setMeetings(r.data.meetings || []))
      .catch(() => setMeetings([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchMeetings(); }, []);

  const fmtDate = d => d ? new Date(d).toLocaleDateString("en-US",{ weekday:"short",month:"short",day:"numeric",year:"numeric" }) : "";

  const filtered = meetings.filter(m => {
    const ms = filterStatus === "all" || (m.status||"pending") === filterStatus;
    const mt = filterType   === "all" || m.meetingType === filterType;
    const ms2 = !search || [m.title, m.contactName, m.customerId?.name, m.vendorId?.companyName]
      .some(v => v?.toLowerCase().includes(search.toLowerCase()));
    return ms && mt && ms2;
  });

  const stats = [
    ["Total",     meetings.length,                                              "#4f46e5","#eef2ff","#e0e7ff"],
    ["Pending",   meetings.filter(m=>(m.status||"pending")==="pending").length, "#d97706","#fffbeb","#fde68a"],
    ["Confirmed", meetings.filter(m=>m.status==="confirmed").length,            "#16a34a","#f0fdf4","#bbf7d0"],
    ["Completed", meetings.filter(m=>m.status==="completed").length,            "#6366f1","#f0f1ff","#c7d2fe"],
  ];

  const showCompany = role === "superadmin";
  const gridCols = showCompany
    ? "2fr 1.2fr 1.2fr 1fr 1fr 1fr 32px"
    : "2fr 1.4fr 1.2fr 1fr 1fr 32px";
  const headers = ["Meeting","Customer", showCompany && "Company","Date & Time","Type","Status",""].filter(Boolean);

  const pageTitle = { superadmin:"All Meetings", vendor:"Company Meetings", staff:"Company Meetings" }[role] || "Meetings";
  const pageDesc  = { superadmin:"Platform-wide overview — read only", vendor:"All meetings for your company", staff:"Meetings scheduled with your company" }[role] || "";

  return (
    <Layout>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700&display=swap');
        @keyframes spin { to { transform:rotate(360deg); } }
        .mtg-row { transition:background 0.15s; cursor:pointer; }
        .mtg-row:hover { background:#f8f9ff !important; }
        .fchip:hover { border-color:#a5b4fc !important; color:#4f46e5 !important; }
        .srch:focus { border-color:#6366f1 !important; box-shadow:0 0 0 3px rgba(99,102,241,0.1) !important; background:#fff !important; }
      `}</style>

      {detail     && <DetailModal m={detail} onClose={()=>setDetail(null)} role={role} />}
      {showCreate && <CreateModal onClose={()=>setShowCreate(false)} onCreated={fetchMeetings} user={user} />}

      {/* Header */}
      <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:12 }}>
        <div>
          <h1 style={{ fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:700,color:"#1e1b4b" }}>{pageTitle}</h1>
          <p style={{ color:"#9ca3af",fontSize:13,marginTop:2,fontFamily:"'DM Sans',sans-serif" }}>{pageDesc}</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={fetchMeetings}
            style={{ display:"flex",alignItems:"center",gap:7,padding:"9px 16px",borderRadius:11,border:"1.5px solid #e0e7ff",background:"#fff",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#6b7280",fontWeight:500 }}>
            <Icon name="refresh" size={13} color="#6b7280" /> Refresh
          </button>
          {/* Create button — only vendor and staff */}
          {!isReadOnly && (
            <button onClick={()=>setShowCreate(true)}
              style={{ display:"flex",alignItems:"center",gap:7,padding:"9px 18px",borderRadius:11,border:"none",
                background:"linear-gradient(135deg,#4f46e5,#6366f1)",cursor:"pointer",
                fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#fff",fontWeight:600,
                boxShadow:"0 4px 14px rgba(79,70,229,0.28)" }}>
              <Icon name="plus" size={14} color="#fff" /> Schedule Meeting
            </button>
          )}
          {/* Read-only badge for admin */}
          {isReadOnly && (
            <div style={{ display:"flex",alignItems:"center",gap:6,padding:"9px 14px",borderRadius:11,
              background:"#f0f1ff",border:"1.5px solid #e0e7ff" }}>
              <Icon name="info" size={13} color="#6366f1" />
              <span style={{ fontFamily:"'DM Sans',sans-serif",fontSize:11,fontWeight:600,color:"#6366f1" }}>Read Only</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:22 }}>
        {stats.map(([label,count,color,bg,border])=>(
          <div key={label} style={{ background:bg,borderRadius:16,padding:"16px 18px",border:`1.5px solid ${border}`,boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
            <p style={{ fontFamily:"'Syne',sans-serif",fontSize:26,fontWeight:700,color,lineHeight:1 }}>{count}</p>
            <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:12,color,fontWeight:500,marginTop:4,opacity:0.8 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:16,flexWrap:"wrap" }}>
        <div style={{ position:"relative",flex:1,minWidth:200 }}>
          <Icon name="search" size={14} color="#9ca3af" style={{ position:"absolute",left:12,top:"50%",transform:"translateY(-50%)" }}/>
          <input className="srch" value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search by title or customer..."
            style={{ width:"100%",padding:"9px 14px 9px 36px",borderRadius:11,border:"1.5px solid #e5e7eb",background:"#f9fafb",outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#374151",transition:"all 0.15s",boxSizing:"border-box" }} />
        </div>
        <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
          {["all","pending","confirmed","completed","cancelled"].map(s=>(
            <button key={s} className="fchip" onClick={()=>setFilterStatus(s)}
              style={{ padding:"6px 13px",borderRadius:9,fontSize:11,fontWeight:600,
                border:`1.5px solid ${filterStatus===s?"#6366f1":"#e5e7eb"}`,
                background:filterStatus===s?"#f0f1ff":"#fff",
                color:filterStatus===s?"#4f46e5":"#6b7280",
                cursor:"pointer",fontFamily:"'DM Sans',sans-serif",textTransform:"capitalize",transition:"all 0.15s" }}>
              {s==="all"?"All":s}
            </button>
          ))}
        </div>
        <select value={filterType} onChange={e=>setFilterType(e.target.value)}
          style={{ padding:"8px 12px",borderRadius:11,border:"1.5px solid #e5e7eb",background:"#fff",fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#374151",cursor:"pointer",outline:"none" }}>
          <option value="all">All Types</option>
          {MEETING_TYPES.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ display:"flex",alignItems:"center",justifyContent:"center",height:240,background:"#fff",borderRadius:20,border:"1.5px solid #e8eaff" }}>
          <div style={{ width:36,height:36,border:"3px solid #e0e7ff",borderTopColor:"#4f46e5",borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/>
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign:"center",padding:"80px 20px",background:"#fff",borderRadius:20,border:"1.5px solid #e8eaff" }}>
          <div style={{ width:56,height:56,borderRadius:16,background:"#f0f1ff",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
            <Icon name="calendar" size={24} color="#a5b4fc" />
          </div>
          <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,color:"#1e1b4b",fontSize:15 }}>No meetings found</p>
          <p style={{ color:"#9ca3af",fontSize:13,marginTop:6 }}>{search?"Try a different search":"No meetings match the selected filters"}</p>
          {!isReadOnly && !search && filterStatus==="all" && (
            <button onClick={()=>setShowCreate(true)}
              style={{ marginTop:20,padding:"10px 24px",borderRadius:12,border:"none",background:"linear-gradient(135deg,#4f46e5,#6366f1)",color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer",boxShadow:"0 4px 12px rgba(79,70,229,0.25)" }}>
              Schedule First Meeting
            </button>
          )}
        </div>
      ) : (
        <div style={{ background:"#fff",borderRadius:20,border:"1.5px solid #e8eaff",overflow:"hidden",boxShadow:"0 2px 16px rgba(79,70,229,0.07)" }}>
          {/* Head */}
          <div style={{ display:"grid",gridTemplateColumns:gridCols,padding:"11px 20px",background:"#f8f9ff",borderBottom:"1.5px solid #e8eaff" }}>
            {headers.map((h,i)=>(
              <span key={i} style={{ fontSize:11,fontWeight:700,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em" }}>{h}</span>
            ))}
          </div>

          {/* Rows */}
          {filtered.map((m,i)=>(
            <div key={m._id||i} className="mtg-row" onClick={()=>setDetail(m)}
              style={{ display:"grid",gridTemplateColumns:gridCols,padding:"14px 20px",borderBottom:i<filtered.length-1?"1px solid #f3f4f6":"none",alignItems:"center",background:"#fff" }}>

              {/* Title */}
              <div style={{ display:"flex",alignItems:"center",gap:11,minWidth:0 }}>
                <div style={{ width:38,height:38,borderRadius:11,background:"#f0f1ff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                  <Icon name={typeIcon(m.meetingType)} size={17} color="#6366f1" />
                </div>
                <div style={{ minWidth:0 }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"#1e1b4b",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginBottom:3 }}>{m.title}</p>
                  <PriorityBadge p={m.priority} />
                </div>
              </div>

              {/* Customer */}
              <div style={{ display:"flex",alignItems:"center",gap:8,minWidth:0 }}>
                <div style={{ width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#10b981,#34d399)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                  <span style={{ color:"#fff",fontSize:11,fontWeight:700,fontFamily:"'Syne',sans-serif" }}>
                    {(m.customerId?.name||m.contactName||"?").charAt(0).toUpperCase()}
                  </span>
                </div>
                <div style={{ minWidth:0 }}>
                  <p style={{ fontSize:12,color:"#374151",fontFamily:"'DM Sans',sans-serif",fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>
                    {m.customerId?.name||m.contactName||"—"}
                  </p>
                  <p style={{ fontSize:10,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>
                    {m.customerId?.email||m.contactEmail||""}
                  </p>
                </div>
              </div>

              {/* Company — admin only */}
              {showCompany && (
                <div style={{ display:"flex",alignItems:"center",gap:8,minWidth:0 }}>
                  <div style={{ width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#4f46e5,#818cf8)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <span style={{ color:"#fff",fontSize:11,fontWeight:700,fontFamily:"'Syne',sans-serif" }}>
                      {m.vendorId?.companyName?.charAt(0)?.toUpperCase()||"?"}
                    </span>
                  </div>
                  <span style={{ fontSize:12,color:"#374151",fontFamily:"'DM Sans',sans-serif",fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>
                    {m.vendorId?.companyName||"—"}
                  </span>
                </div>
              )}

              {/* Date */}
              <div>
                <p style={{ fontSize:12,color:"#374151",fontFamily:"'DM Sans',sans-serif",fontWeight:500 }}>{fmtDate(m.date)}</p>
                <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:3 }}>
                  <Icon name="clock" size={10} color="#9ca3af" />
                  <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif" }}>{m.time} · {m.duration}</p>
                </div>
              </div>

              {/* Type */}
              <span style={{ fontSize:11,color:"#6366f1",fontWeight:600,fontFamily:"'DM Sans',sans-serif" }}>
                {MEETING_TYPES.find(t=>t.id===m.meetingType)?.label||m.meetingType}
              </span>

              {/* Status */}
              <StatusBadge status={m.status} />

              {/* Arrow */}
              <div style={{ display:"flex",alignItems:"center",justifyContent:"center" }}>
                <Icon name="chevronR" size={14} color="#c7d2fe" />
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default MeetingsPage;
