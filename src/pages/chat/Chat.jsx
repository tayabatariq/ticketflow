import { useState, useEffect } from "react";
import Layout from "../../components/Layout.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { toast } from "react-hot-toast";
import api from "../../services/api.js";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const TIME_SLOTS = [
  "09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
  "12:00 PM","12:30 PM","01:00 PM","01:30 PM","02:00 PM","02:30 PM",
  "03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM",
];
const MEETING_TYPES = [
  { id:"support",    label:"Support Session",   desc:"Get help with an issue" },
  { id:"onboarding", label:"Onboarding Call",   desc:"Platform walkthrough" },
  { id:"demo",       label:"Product Demo",      desc:"See features in action" },
  { id:"followup",   label:"Follow-up Meeting", desc:"Continue a previous discussion" },
  { id:"escalation", label:"Issue Escalation",  desc:"Urgent problem resolution" },
];
const DURATIONS = ["30 min","45 min","1 hour","1.5 hours","2 hours"];
const MEETING_TYPE_LABELS = {
  support:"Support Session", onboarding:"Onboarding Call",
  demo:"Product Demo", followup:"Follow-up Meeting", escalation:"Issue Escalation",
};

const Icon = ({ name, size=16, color="currentColor", style={} }) => {
  const s = { width:size, height:size, flexShrink:0, ...style };
  const paths = {
    calendar:   <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    clock:      <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    building:   <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    user:       <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    mail:       <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    phone:      <><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.15 9.8a2 2 0 011.99-1.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.37-1.37a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></>,
    check:      <polyline points="20 6 9 17 4 12"/>,
    chevronR:   <polyline points="9 18 15 12 9 6"/>,
    chevronL:   <polyline points="15 18 9 12 15 6"/>,
    x:          <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    list:       <><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></>,
    headphones: <><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></>,
    rocket:     <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/></>,
    zap:        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    refresh:    <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></>,
    info:       <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    notes:      <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
    tag:        <><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
  };
  return (
    <svg width={s.width} height={s.height} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={s}>
      {paths[name]}
    </svg>
  );
};

const meetingTypeIcon = (type) => ({ support:"headphones", onboarding:"rocket", demo:"info", followup:"refresh", escalation:"zap" }[type] || "calendar");

const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-US",{ weekday:"short", month:"short", day:"numeric", year:"numeric" }) : "";
const fmtFull = (d) => d ? new Date(d).toLocaleDateString("en-US",{ weekday:"long", month:"long", day:"numeric", year:"numeric" }) : "";
function getDaysInMonth(y,m) { return new Date(y,m+1,0).getDate(); }
function getFirstDay(y,m)    { return new Date(y,m,1).getDay(); }

const StatusBadge = ({ status }) => {
  const cfg = {
    pending:   { bg:"#fffbeb", color:"#d97706", border:"#fde68a", label:"Pending" },
    confirmed: { bg:"#f0fdf4", color:"#16a34a", border:"#bbf7d0", label:"Confirmed" },
    cancelled: { bg:"#fef2f2", color:"#dc2626", border:"#fecaca", label:"Cancelled" },
    completed: { bg:"#f0f1ff", color:"#4f46e5", border:"#c7d2fe", label:"Completed" },
  }[status] || { bg:"#f3f4f6", color:"#6b7280", border:"#e5e7eb", label: status || "Pending" };
  return (
    <span style={{ padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700,
      background:cfg.bg, color:cfg.color, border:`1px solid ${cfg.border}`,
      fontFamily:"'DM Sans',sans-serif", textTransform:"capitalize", whiteSpace:"nowrap" }}>
      {cfg.label}
    </span>
  );
};

const PriorityBadge = ({ priority }) => {
  const cfg = {
    high:   { bg:"#fef2f2", color:"#dc2626", border:"#fecaca" },
    medium: { bg:"#fffbeb", color:"#d97706", border:"#fde68a" },
    low:    { bg:"#f0fdf4", color:"#16a34a", border:"#bbf7d0" },
  }[priority] || { bg:"#f3f4f6", color:"#6b7280", border:"#e5e7eb" };
  return (
    <span style={{ padding:"2px 8px", borderRadius:20, fontSize:10, fontWeight:700,
      background:cfg.bg, color:cfg.color, border:`1px solid ${cfg.border}`,
      fontFamily:"'DM Sans',sans-serif", textTransform:"capitalize" }}>
      {priority}
    </span>
  );
};

function MeetingDetailModal({ meeting, onClose }) {
  if (!meeting) return null;
  const Section = ({ title }) => (
    <p style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:11, color:"#9ca3af",
      letterSpacing:"0.08em", textTransform:"uppercase", margin:"20px 0 8px" }}>{title}</p>
  );
  const Row = ({ icon, label, value }) => !value ? null : (
    <div style={{ display:"flex", gap:12, padding:"10px 0", borderBottom:"1px solid #f3f4f6", alignItems:"flex-start" }}>
      <div style={{ width:32, height:32, borderRadius:9, background:"#f0f1ff",
        display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <Icon name={icon} size={14} color="#6366f1" />
      </div>
      <div>
        <p style={{ fontSize:11, color:"#9ca3af", fontFamily:"'DM Sans',sans-serif",
          marginBottom:2, textTransform:"uppercase", letterSpacing:"0.04em", fontWeight:600 }}>{label}</p>
        <p style={{ fontSize:13, color:"#1f2937", fontFamily:"'DM Sans',sans-serif", fontWeight:500, lineHeight:1.5 }}>{value}</p>
      </div>
    </div>
  );
  return (
    <div onClick={e => e.target===e.currentTarget && onClose()}
      style={{ position:"fixed", inset:0, background:"rgba(15,15,35,0.55)", zIndex:9999,
        display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"#fff", borderRadius:22, width:"100%", maxWidth:560,
        maxHeight:"92vh", overflow:"hidden", display:"flex", flexDirection:"column",
        boxShadow:"0 32px 80px rgba(0,0,0,0.2)" }}>
        <div style={{ background:"linear-gradient(135deg,#4f46e5,#6366f1)", padding:"20px 20px", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, minWidth:0 }}>
              <div style={{ width:40, height:40, borderRadius:13, background:"rgba(255,255,255,0.15)",
                display:"flex", alignItems:"center", justifyContent:"center",
                border:"1px solid rgba(255,255,255,0.25)", flexShrink:0 }}>
                <Icon name={meetingTypeIcon(meeting.meetingType)} size={18} color="#fff" />
              </div>
              <div style={{ minWidth:0 }}>
                <p style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:"#fff", fontSize:14, lineHeight:1.3,
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {meeting.title}
                </p>
                <p style={{ color:"rgba(255,255,255,0.7)", fontSize:11, fontFamily:"'DM Sans',sans-serif", marginTop:3 }}>
                  {MEETING_TYPE_LABELS[meeting.meetingType] || meeting.meetingType}
                </p>
              </div>
            </div>
            <button onClick={onClose}
              style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.2)",
                borderRadius:9, width:34, height:34, display:"flex", alignItems:"center",
                justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
              <Icon name="x" size={15} color="#fff" />
            </button>
          </div>
          <div style={{ display:"flex", gap:8, marginTop:14, flexWrap:"wrap" }}>
            <StatusBadge status={meeting.status} />
            <PriorityBadge priority={meeting.priority} />
          </div>
        </div>
        <div style={{ overflowY:"auto", padding:"4px 20px 20px", flex:1 }}>
          <Section title="Schedule" />
          <Row icon="calendar" label="Date"     value={fmtFull(meeting.date)} />
          <Row icon="clock"    label="Time"     value={meeting.time} />
          <Row icon="clock"    label="Duration" value={meeting.duration} />
          <Section title="Company" />
          <Row icon="building" label="Company Name"  value={meeting.vendorId?.companyName} />
          <Row icon="mail"     label="Company Email" value={meeting.vendorId?.email} />
          <Section title="Contact Information" />
          <Row icon="user"  label="Name"  value={meeting.contactName} />
          <Row icon="mail"  label="Email" value={meeting.contactEmail} />
          <Row icon="phone" label="Phone" value={meeting.contactPhone} />
          {(meeting.description || meeting.agenda) && (
            <>
              <Section title="Meeting Details" />
              {meeting.description && (
                <div style={{ marginBottom:14 }}>
                  <p style={{ fontSize:11, color:"#9ca3af", fontFamily:"'DM Sans',sans-serif",
                    marginBottom:6, textTransform:"uppercase", letterSpacing:"0.04em", fontWeight:600 }}>Description</p>
                  <div style={{ background:"#f8f9ff", borderRadius:12, padding:"13px 15px",
                    fontSize:13, color:"#374151", fontFamily:"'DM Sans',sans-serif",
                    lineHeight:1.7, border:"1px solid #e8eaff" }}>
                    {meeting.description}
                  </div>
                </div>
              )}
              {meeting.agenda && (
                <div>
                  <p style={{ fontSize:11, color:"#9ca3af", fontFamily:"'DM Sans',sans-serif",
                    marginBottom:6, textTransform:"uppercase", letterSpacing:"0.04em", fontWeight:600 }}>Agenda / Topics</p>
                  <div style={{ background:"#f8f9ff", borderRadius:12, padding:"13px 15px",
                    fontSize:13, color:"#374151", fontFamily:"'DM Sans',sans-serif",
                    lineHeight:1.7, border:"1px solid #e8eaff" }}>
                    {meeting.agenda}
                  </div>
                </div>
              )}
            </>
          )}
          <div style={{ marginTop:20, padding:"10px 14px", background:"#f8f9ff",
            borderRadius:10, border:"1px solid #e8eaff" }}>
            <p style={{ fontSize:11, color:"#9ca3af", fontFamily:"'DM Sans',sans-serif" }}>
              Scheduled on {fmtDate(meeting.createdAt)}
            </p>
          </div>
        </div>
        <div style={{ padding:"14px 20px", borderTop:"1px solid #f3f4f6", background:"#fafafa", flexShrink:0 }}>
          <button onClick={onClose} style={{ width:"100%", padding:"10px", borderRadius:12,
            border:"1.5px solid #e0e7ff", background:"#fff", color:"#4f46e5",
            fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:13, cursor:"pointer" }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function MiniCalendar({ selected, onSelect }) {
  const today = new Date();
  const [vy, setVy] = useState(today.getFullYear());
  const [vm, setVm] = useState(today.getMonth());
  const cells = Array(getFirstDay(vy,vm)).fill(null).concat(Array.from({length:getDaysInMonth(vy,vm)},(_,i)=>i+1));
  const isPast  = d => { const dt=new Date(vy,vm,d); dt.setHours(0,0,0,0); const t=new Date(); t.setHours(0,0,0,0); return dt<t; };
  const isSel   = d => selected && selected.getDate()===d && selected.getMonth()===vm && selected.getFullYear()===vy;
  const isToday = d => today.getDate()===d && today.getMonth()===vm && today.getFullYear()===vy;
  const prev = () => vm===0 ? (setVm(11),setVy(y=>y-1)) : setVm(m=>m-1);
  const next = () => vm===11 ? (setVm(0),setVy(y=>y+1)) : setVm(m=>m+1);
  return (
    <div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
        <button onClick={prev} style={{ width:30,height:30,borderRadius:8,border:"none",background:"#f3f4f6",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>
          <Icon name="chevronL" size={14} color="#6b7280" />
        </button>
        <span style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"#1e1b4b" }}>{MONTHS[vm]} {vy}</span>
        <button onClick={next} style={{ width:30,height:30,borderRadius:8,border:"none",background:"#f3f4f6",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>
          <Icon name="chevronR" size={14} color="#6b7280" />
        </button>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",marginBottom:8 }}>
        {DAYS.map(d=><div key={d} style={{ textAlign:"center",fontSize:10,fontWeight:700,color:"#9ca3af",padding:"2px 0" }}>{d}</div>)}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"2px 0" }}>
        {cells.map((d,i)=>(
          <div key={i} style={{ display:"flex",alignItems:"center",justifyContent:"center" }}>
            {d ? (
              <button onClick={()=>!isPast(d)&&onSelect(new Date(vy,vm,d))} disabled={isPast(d)}
                style={{ width:32,height:32,borderRadius:10,fontSize:11,fontWeight:isSel(d)?700:400,
                  cursor:isPast(d)?"not-allowed":"pointer",border:"none",transition:"all 0.15s",
                  background:isSel(d)?"linear-gradient(135deg,#4f46e5,#6366f1)":isToday(d)?"#eef2ff":"transparent",
                  color:isSel(d)?"#fff":isPast(d)?"#d1d5db":isToday(d)?"#4f46e5":"#374151",
                  boxShadow:isSel(d)?"0 4px 12px rgba(79,70,229,0.3)":"none" }}>
                {d}
              </button>
            ) : <div style={{ width:32,height:32 }}/>}
          </div>
        ))}
      </div>
    </div>
  );
}

function StepBar({ current }) {
  const steps = ["Meeting Type","Date & Time","Details","Confirm"];
  return (
    <div style={{ display:"flex",alignItems:"center",marginBottom:28 }}>
      {steps.map((label,i)=>{
        const idx=i+1; const done=idx<current; const active=idx===current;
        return (
          <div key={label} style={{ display:"flex",alignItems:"center",flex:i<steps.length-1?1:"none" }}>
            <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:4 }}>
              <div style={{ width:30,height:30,borderRadius:10,fontSize:11,fontWeight:700,
                display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",
                background:done?"#4f46e5":active?"linear-gradient(135deg,#4f46e5,#6366f1)":"#f3f4f6",
                color:done||active?"#fff":"#9ca3af",
                boxShadow:active?"0 4px 12px rgba(79,70,229,0.3)":"none",transition:"all 0.3s" }}>
                {done ? <Icon name="check" size={12} color="#fff" /> : idx}
              </div>
              <span style={{ fontSize:9,fontWeight:active?600:400,color:active?"#4f46e5":"#9ca3af",
                fontFamily:"'DM Sans',sans-serif",whiteSpace:"nowrap" }}>{label}</span>
            </div>
            {i<steps.length-1 && (
              <div style={{ flex:1,height:2,margin:"0 4px",marginBottom:16,borderRadius:2,
                background:done?"#4f46e5":"#e5e7eb",transition:"background 0.3s" }}/>
            )}
          </div>
        );
      })}
    </div>
  );
}

const Chat = () => {
  const { user } = useAuth();
  const [step,            setStep]           = useState(1);
  const [vendors,         setVendors]        = useState([]);
  const [selectedVendor,  setSelectedVendor] = useState(null);
  const [meetingType,     setMeetingType]    = useState(null);
  const [selectedDate,    setSelectedDate]   = useState(null);
  const [selectedTime,    setSelectedTime]   = useState(null);
  const [duration,        setDuration]       = useState("30 min");
  const [submitting,      setSubmitting]     = useState(false);
  const [submitted,       setSubmitted]      = useState(false);
  const [meetings,        setMeetings]       = useState([]);
  const [loadingMeetings, setLoadingMeetings]= useState(true);
  const [activeTab,       setActiveTab]      = useState("schedule");
  const [detailMeeting,   setDetailMeeting]  = useState(null);
  const [filterStatus,    setFilterStatus]   = useState("all");

  const [form, setForm] = useState({
    title:"", description:"", agenda:"",
    name:user?.name||"", email:user?.email||"", phone:"",
    priority:"medium", notifyVendor:true, notifyStaff:true, notifyAdmin:true,
  });

  const fetchMeetings = () => {
    setLoadingMeetings(true);
    api.get("/meetings/my")
      .then(r => setMeetings(r.data.meetings || []))
      .catch(() => setMeetings([]))
      .finally(() => setLoadingMeetings(false));
  };

  useEffect(() => {
    api.get("/vendor/approved")
      .then(r => setVendors(r.data.vendors || []))
      .catch(() => setVendors([]));
    fetchMeetings();
  }, []);

  const handleSubmit = async () => {
    if (!selectedVendor || !meetingType || !selectedDate || !selectedTime || !form.title) {
      return toast.error("Please fill all required fields");
    }
    setSubmitting(true);
    try {
      await api.post("/meetings", {
        vendorId:selectedVendor._id, meetingType,
        date:selectedDate.toISOString(), time:selectedTime, duration,
        title:form.title, description:form.description, agenda:form.agenda,
        contactName:form.name, contactEmail:form.email, contactPhone:form.phone,
        priority:form.priority,
        notifications:{ vendor:form.notifyVendor, staff:form.notifyStaff, admin:form.notifyAdmin },
      });
      setSubmitted(true);
      fetchMeetings();
      toast.success("Meeting scheduled! Confirmation emails sent.");
    } catch {
      toast.error("Failed to schedule meeting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1); setMeetingType(null); setSelectedDate(null);
    setSelectedTime(null); setDuration("30 min"); setSelectedVendor(null); setSubmitted(false);
    setForm({ title:"",description:"",agenda:"",name:user?.name||"",email:user?.email||"",phone:"",priority:"medium",notifyVendor:true,notifyStaff:true,notifyAdmin:true });
  };

  const fmt = (d) => d ? new Date(d).toLocaleDateString("en-US",{ weekday:"short",month:"short",day:"numeric",year:"numeric" }) : "";
  const filteredMeetings = filterStatus==="all" ? meetings : meetings.filter(m=>(m.status||"pending")===filterStatus);

  if (submitted) return (
    <Layout>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700&display=swap');`}</style>
      <div style={{ maxWidth:480,margin:"40px auto",textAlign:"center",fontFamily:"'DM Sans',sans-serif",padding:"0 16px" }}>
        <div style={{ width:72,height:72,borderRadius:22,margin:"0 auto 20px",
          background:"linear-gradient(135deg,#4f46e5,#6366f1)",
          display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:"0 16px 40px rgba(79,70,229,0.3)" }}>
          <Icon name="check" size={30} color="#fff" />
        </div>
        <h2 style={{ fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700,color:"#1e1b4b",marginBottom:8 }}>
          Meeting Scheduled!
        </h2>
        <p style={{ color:"#6b7280",fontSize:13,marginBottom:8 }}><strong>{form.title}</strong> has been confirmed.</p>
        <div style={{ background:"#f0f1ff",borderRadius:16,padding:"14px 20px",marginBottom:20,border:"1px solid #e0e7ff" }}>
          <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,color:"#4f46e5",fontSize:14 }}>
            {fmt(selectedDate)} · {selectedTime}
          </p>
          <p style={{ color:"#6b7280",fontSize:12,marginTop:4 }}>{selectedVendor?.companyName} · {duration}</p>
        </div>
        <p style={{ color:"#9ca3af",fontSize:12,marginBottom:20 }}>
          Confirmation emails sent to you, vendor, staff, and admin.
        </p>
        <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
          <button onClick={resetForm} style={{ padding:"11px 24px",borderRadius:12,border:"none",cursor:"pointer",
            background:"linear-gradient(135deg,#4f46e5,#6366f1)",color:"#fff",
            fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13,
            boxShadow:"0 4px 14px rgba(79,70,229,0.25)" }}>
            Schedule Another
          </button>
          <button onClick={()=>{ setSubmitted(false); setActiveTab("meetings"); }}
            style={{ padding:"11px 24px",borderRadius:12,border:"1.5px solid #e0e7ff",cursor:"pointer",
              background:"#fff",color:"#4f46e5",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13 }}>
            View My Meetings
          </button>
        </div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700&display=swap');
        @keyframes spin { to { transform:rotate(360deg); } }
        .meet-input{font-family:'DM Sans',sans-serif;font-size:13px;color:#1f2937;background:#f9fafb;border:1.5px solid #e5e7eb;border-radius:12px;padding:10px 14px;width:100%;outline:none;transition:all 0.15s;box-sizing:border-box;}
        .meet-input:focus{border-color:#6366f1;background:#fff;box-shadow:0 0 0 3px rgba(99,102,241,0.1);}
        .meet-card{transition:all 0.18s;cursor:pointer;}
        .meet-card:hover{transform:translateY(-2px);}
        .slot-btn:hover{background:#eef2ff !important;border-color:#a5b4fc !important;color:#4f46e5 !important;}
        .mtg-row{transition:background 0.15s;cursor:pointer;}
        .mtg-row:hover{background:#f8f9ff !important;}
        .filter-btn:hover{border-color:#a5b4fc !important;color:#4f46e5 !important;}
      `}</style>

      <MeetingDetailModal meeting={detailMeeting} onClose={()=>setDetailMeeting(null)} />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 style={{ fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700,color:"#1e1b4b" }}>Schedule a Meeting</h1>
          <p style={{ color:"#9ca3af",fontSize:12,marginTop:2,fontFamily:"'DM Sans',sans-serif" }}>
            Book a meeting with your company's support team
          </p>
        </div>
        <div style={{ display:"flex",background:"#f3f4f6",borderRadius:12,padding:4,gap:2 }}>
          {[["schedule","Schedule","calendar"],["meetings","My Meetings","list"]].map(([tab,label,icon])=>(
            <button key={tab} onClick={()=>{ setActiveTab(tab); if(tab==="schedule") resetForm(); }}
              style={{ padding:"7px 12px",borderRadius:9,border:"none",cursor:"pointer",
                fontFamily:"'DM Sans',sans-serif",fontSize:11,fontWeight:600,transition:"all 0.15s",
                background:activeTab===tab?"#fff":"transparent",
                color:activeTab===tab?"#4f46e5":"#9ca3af",
                boxShadow:activeTab===tab?"0 1px 4px rgba(0,0,0,0.08)":"none" }}>
              <div style={{ display:"flex",alignItems:"center",gap:5 }}>
                <Icon name={icon} size={12} color={activeTab===tab?"#4f46e5":"#9ca3af"} />
                {label}
                {tab==="meetings" && meetings.length>0 && (
                  <span style={{ background:"#4f46e5",color:"#fff",borderRadius:20,
                    fontSize:9,fontWeight:700,padding:"1px 5px",minWidth:16,textAlign:"center" }}>
                    {meetings.length}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* MY MEETINGS TAB */}
      {activeTab==="meetings" && (
        <div>
          {/* Stats — 2 cols mobile, 4 cols desktop */}
          {meetings.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {[
                ["Total",     meetings.length,                                              "#4f46e5","#eef2ff","#e0e7ff"],
                ["Pending",   meetings.filter(m=>(m.status||"pending")==="pending").length, "#d97706","#fffbeb","#fde68a"],
                ["Confirmed", meetings.filter(m=>m.status==="confirmed").length,            "#16a34a","#f0fdf4","#bbf7d0"],
                ["Completed", meetings.filter(m=>m.status==="completed").length,            "#6366f1","#f0f1ff","#c7d2fe"],
              ].map(([label,count,color,bg,border])=>(
                <div key={label} style={{ background:bg,borderRadius:16,padding:"14px 16px",
                  border:`1.5px solid ${border}`,boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:700,color,lineHeight:1 }}>{count}</p>
                  <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:11,color,fontWeight:500,marginTop:4,opacity:0.8 }}>{label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Filter + Refresh */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap gap-1.5">
              {["all","pending","confirmed","completed","cancelled"].map(s=>(
                <button key={s} className="filter-btn" onClick={()=>setFilterStatus(s)}
                  style={{ padding:"5px 11px",borderRadius:9,
                    border:`1.5px solid ${filterStatus===s?"#6366f1":"#e5e7eb"}`,
                    background:filterStatus===s?"#f0f1ff":"#fff",
                    color:filterStatus===s?"#4f46e5":"#6b7280",
                    fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:600,
                    cursor:"pointer",transition:"all 0.15s",textTransform:"capitalize" }}>
                  {s==="all"?"All":s}
                </button>
              ))}
            </div>
            <button onClick={fetchMeetings}
              style={{ display:"flex",alignItems:"center",gap:5,padding:"6px 12px",
                borderRadius:9,border:"1.5px solid #e5e7eb",background:"#fff",
                cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#6b7280",fontWeight:500 }}>
              <Icon name="refresh" size={12} color="#6b7280" />
              Refresh
            </button>
          </div>

          {/* Content */}
          {loadingMeetings ? (
            <div style={{ display:"flex",alignItems:"center",justifyContent:"center",height:180,
              background:"#fff",borderRadius:20,border:"1.5px solid #e8eaff" }}>
              <div style={{ width:32,height:32,border:"3px solid #e0e7ff",borderTopColor:"#4f46e5",
                borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/>
            </div>
          ) : filteredMeetings.length===0 ? (
            <div style={{ textAlign:"center",padding:"60px 20px",background:"#fff",
              borderRadius:20,border:"1.5px solid #e8eaff" }}>
              <div style={{ width:48,height:48,borderRadius:14,background:"#f0f1ff",
                display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px" }}>
                <Icon name="calendar" size={22} color="#a5b4fc" />
              </div>
              <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,color:"#1e1b4b",fontSize:14 }}>
                {filterStatus==="all" ? "No meetings yet" : `No ${filterStatus} meetings`}
              </p>
              <p style={{ color:"#9ca3af",fontSize:12,marginTop:6 }}>
                {filterStatus==="all" ? "Schedule your first meeting to get started" : "Try a different filter"}
              </p>
              {filterStatus==="all" && (
                <button onClick={()=>setActiveTab("schedule")}
                  style={{ marginTop:16,padding:"9px 22px",borderRadius:12,border:"none",
                    background:"linear-gradient(135deg,#4f46e5,#6366f1)",color:"#fff",
                    fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:12,cursor:"pointer" }}>
                  Schedule a Meeting
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop table — hidden on mobile */}
              <div className="hidden sm:block" style={{ background:"#fff",borderRadius:20,border:"1.5px solid #e8eaff",
                overflow:"hidden",boxShadow:"0 2px 16px rgba(79,70,229,0.07)" }}>
                <div style={{ display:"grid",gridTemplateColumns:"2fr 1.4fr 1.1fr 1fr 1fr 36px",
                  padding:"10px 20px",background:"#f8f9ff",borderBottom:"1.5px solid #e8eaff" }}>
                  {["Meeting","Company","Date & Time","Type","Status",""].map((h,i)=>(
                    <span key={i} style={{ fontSize:10,fontWeight:700,color:"#9ca3af",
                      fontFamily:"'DM Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em" }}>{h}</span>
                  ))}
                </div>
                {filteredMeetings.map((m,i)=>(
                  <div key={m._id||i} className="mtg-row" onClick={()=>setDetailMeeting(m)}
                    style={{ display:"grid",gridTemplateColumns:"2fr 1.4fr 1.1fr 1fr 1fr 36px",
                      padding:"13px 20px",borderBottom:i<filteredMeetings.length-1?"1px solid #f3f4f6":"none",
                      alignItems:"center",background:"#fff" }}>
                    <div style={{ display:"flex",alignItems:"center",gap:10,minWidth:0 }}>
                      <div style={{ width:36,height:36,borderRadius:10,background:"#f0f1ff",
                        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                        <Icon name={meetingTypeIcon(m.meetingType)} size={16} color="#6366f1" />
                      </div>
                      <div style={{ minWidth:0 }}>
                        <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:12,color:"#1e1b4b",
                          whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginBottom:3 }}>{m.title}</p>
                        <PriorityBadge priority={m.priority} />
                      </div>
                    </div>
                    <div style={{ display:"flex",alignItems:"center",gap:8,minWidth:0 }}>
                      <div style={{ width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#4f46e5,#818cf8)",
                        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                        <span style={{ color:"#fff",fontSize:11,fontWeight:700,fontFamily:"'Syne',sans-serif" }}>
                          {m.vendorId?.companyName?.charAt(0)?.toUpperCase()}
                        </span>
                      </div>
                      <span style={{ fontSize:11,color:"#374151",fontFamily:"'DM Sans',sans-serif",fontWeight:500,
                        whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>
                        {m.vendorId?.companyName || "—"}
                      </span>
                    </div>
                    <div>
                      <p style={{ fontSize:11,color:"#374151",fontFamily:"'DM Sans',sans-serif",fontWeight:500 }}>
                        {fmtDate(m.date)}
                      </p>
                      <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:3 }}>
                        <Icon name="clock" size={10} color="#9ca3af" />
                        <p style={{ fontSize:10,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif" }}>
                          {m.time} · {m.duration}
                        </p>
                      </div>
                    </div>
                    <span style={{ fontSize:10,color:"#6366f1",fontWeight:600,fontFamily:"'DM Sans',sans-serif" }}>
                      {MEETING_TYPE_LABELS[m.meetingType] || m.meetingType}
                    </span>
                    <StatusBadge status={m.status} />
                    <div style={{ display:"flex",alignItems:"center",justifyContent:"center" }}>
                      <Icon name="chevronR" size={13} color="#c7d2fe" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile cards — shown only on mobile */}
              <div className="sm:hidden space-y-3">
                {filteredMeetings.map((m,i)=>(
                  <div key={m._id||i} onClick={()=>setDetailMeeting(m)}
                    style={{ background:"#fff",borderRadius:16,border:"1.5px solid #e8eaff",
                      padding:"14px 16px",boxShadow:"0 2px 8px rgba(79,70,229,0.06)",cursor:"pointer" }}>
                    <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10,marginBottom:10 }}>
                      <div style={{ display:"flex",alignItems:"center",gap:10,minWidth:0 }}>
                        <div style={{ width:36,height:36,borderRadius:10,background:"#f0f1ff",
                          display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                          <Icon name={meetingTypeIcon(m.meetingType)} size={16} color="#6366f1" />
                        </div>
                        <div style={{ minWidth:0 }}>
                          <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"#1e1b4b",
                            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:3 }}>{m.title}</p>
                          <PriorityBadge priority={m.priority} />
                        </div>
                      </div>
                      <StatusBadge status={m.status} />
                    </div>
                    <div style={{ display:"flex",flexWrap:"wrap",gap:12 }}>
                      <div style={{ display:"flex",alignItems:"center",gap:5 }}>
                        <div style={{ width:22,height:22,borderRadius:6,background:"linear-gradient(135deg,#4f46e5,#818cf8)",
                          display:"flex",alignItems:"center",justifyContent:"center" }}>
                          <span style={{ color:"#fff",fontSize:9,fontWeight:700 }}>
                            {m.vendorId?.companyName?.charAt(0)?.toUpperCase()}
                          </span>
                        </div>
                        <span style={{ fontSize:12,color:"#374151",fontFamily:"'DM Sans',sans-serif",fontWeight:500 }}>
                          {m.vendorId?.companyName || "—"}
                        </span>
                      </div>
                      <div style={{ display:"flex",alignItems:"center",gap:4 }}>
                        <Icon name="clock" size={11} color="#9ca3af" />
                        <span style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif" }}>
                          {fmtDate(m.date)} · {m.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* SCHEDULE TAB */}
      {activeTab==="schedule" && (
        <div>
          <StepBar current={step} />

          {/* Step 1 — single col mobile, 2 cols desktop */}
          {step===1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:10,letterSpacing:"0.06em",textTransform:"uppercase" }}>
                  Select Company
                </p>
                <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                  {vendors.length===0 ? (
                    <div style={{ padding:20,textAlign:"center",color:"#9ca3af",fontSize:12,fontFamily:"'DM Sans',sans-serif",background:"#f8f9ff",borderRadius:14,border:"1.5px dashed #e0e7ff" }}>
                      No approved companies found
                    </div>
                  ) : vendors.map(v=>(
                    <div key={v._id} className="meet-card" onClick={()=>setSelectedVendor(v)}
                      style={{ padding:"12px 14px",borderRadius:14,
                        border:`2px solid ${selectedVendor?._id===v._id?"#6366f1":"#e8eaff"}`,
                        background:selectedVendor?._id===v._id?"#f0f1ff":"#fff",
                        boxShadow:selectedVendor?._id===v._id?"0 4px 16px rgba(99,102,241,0.15)":"0 1px 4px rgba(0,0,0,0.04)" }}>
                      <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                        <div style={{ width:38,height:38,borderRadius:11,flexShrink:0,
                          background:"linear-gradient(135deg,#4f46e5,#818cf8)",
                          display:"flex",alignItems:"center",justifyContent:"center",
                          fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:"#fff" }}>
                          {v.companyName?.charAt(0)?.toUpperCase()}
                        </div>
                        <div style={{ flex:1,minWidth:0 }}>
                          <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"#1e1b4b",
                            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{v.companyName}</p>
                          <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",marginTop:1,
                            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{v.email}</p>
                        </div>
                        {selectedVendor?._id===v._id && (
                          <div style={{ width:20,height:20,borderRadius:"50%",background:"#4f46e5",
                            display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                            <Icon name="check" size={10} color="#fff" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:10,letterSpacing:"0.06em",textTransform:"uppercase" }}>
                  Meeting Type
                </p>
                <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                  {MEETING_TYPES.map(t=>(
                    <div key={t.id} className="meet-card" onClick={()=>setMeetingType(t.id)}
                      style={{ padding:"12px 14px",borderRadius:14,
                        border:`2px solid ${meetingType===t.id?"#6366f1":"#e8eaff"}`,
                        background:meetingType===t.id?"#f0f1ff":"#fff",
                        boxShadow:meetingType===t.id?"0 4px 16px rgba(99,102,241,0.15)":"0 1px 4px rgba(0,0,0,0.04)" }}>
                      <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                        <div style={{ width:34,height:34,borderRadius:10,background:meetingType===t.id?"#e0e7ff":"#f3f4f6",
                          display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                          <Icon name={meetingTypeIcon(t.id)} size={16} color={meetingType===t.id?"#4f46e5":"#9ca3af"} />
                        </div>
                        <div style={{ flex:1 }}>
                          <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:12,color:"#1e1b4b" }}>{t.label}</p>
                          <p style={{ fontSize:10,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif" }}>{t.desc}</p>
                        </div>
                        {meetingType===t.id && (
                          <div style={{ width:20,height:20,borderRadius:"50%",background:"#4f46e5",
                            display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                            <Icon name="check" size={10} color="#fff" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — single col mobile, 2 cols desktop */}
          {step===2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:20,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:14,letterSpacing:"0.06em",textTransform:"uppercase" }}>Select Date</p>
                <MiniCalendar selected={selectedDate} onSelect={setSelectedDate} />
                {selectedDate && (
                  <div style={{ marginTop:14,padding:"9px 13px",background:"#f0f1ff",borderRadius:10,border:"1px solid #e0e7ff" }}>
                    <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:12,color:"#4f46e5" }}>{fmt(selectedDate)}</p>
                  </div>
                )}
              </div>

              <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:18,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:10,letterSpacing:"0.06em",textTransform:"uppercase" }}>Select Time</p>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6 }}>
                    {TIME_SLOTS.map(t=>(
                      <button key={t} className="slot-btn" onClick={()=>setSelectedTime(t)}
                        style={{ padding:"7px 2px",borderRadius:10,fontSize:10,fontWeight:600,
                          border:`1.5px solid ${selectedTime===t?"#6366f1":"#e8eaff"}`,
                          background:selectedTime===t?"linear-gradient(135deg,#4f46e5,#6366f1)":"#f9fafb",
                          color:selectedTime===t?"#fff":"#374151",cursor:"pointer",
                          fontFamily:"'DM Sans',sans-serif",
                          boxShadow:selectedTime===t?"0 3px 8px rgba(79,70,229,0.3)":"none",
                          transition:"all 0.15s" }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:18,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:10,letterSpacing:"0.06em",textTransform:"uppercase" }}>Duration</p>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:7 }}>
                    {DURATIONS.map(d=>(
                      <button key={d} onClick={()=>setDuration(d)}
                        style={{ padding:"6px 12px",borderRadius:10,fontSize:11,fontWeight:600,
                          border:`1.5px solid ${duration===d?"#6366f1":"#e8eaff"}`,
                          background:duration===d?"#f0f1ff":"#f9fafb",
                          color:duration===d?"#4f46e5":"#6b7280",
                          cursor:"pointer",fontFamily:"'DM Sans',sans-serif",transition:"all 0.15s" }}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3 — single col mobile, 2 cols desktop */}
          {step===3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:20,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:14,letterSpacing:"0.06em",textTransform:"uppercase" }}>Meeting Details</p>
                  <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
                    {[
                      { key:"title",       label:"Meeting Title *", placeholder:"e.g. Product Support Session", type:"input" },
                      { key:"description", label:"Description",     placeholder:"Brief description...",         type:"textarea" },
                      { key:"agenda",      label:"Agenda / Topics", placeholder:"List main topics...",          type:"textarea" },
                    ].map(f=>(
                      <div key={f.key}>
                        <label style={{ fontSize:10,fontWeight:600,color:"#6b7280",fontFamily:"'DM Sans',sans-serif",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.04em" }}>
                          {f.label}
                        </label>
                        {f.type==="input"
                          ? <input className="meet-input" placeholder={f.placeholder} value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} />
                          : <textarea className="meet-input" rows={3} placeholder={f.placeholder} value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} style={{ resize:"none" }} />
                        }
                      </div>
                    ))}
                    <div>
                      <label style={{ fontSize:10,fontWeight:600,color:"#6b7280",fontFamily:"'DM Sans',sans-serif",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.04em" }}>Priority</label>
                      <div style={{ display:"flex",gap:7 }}>
                        {["low","medium","high"].map(p=>(
                          <button key={p} onClick={()=>setForm({...form,priority:p})}
                            style={{ flex:1,padding:"8px 0",borderRadius:10,fontSize:11,fontWeight:600,
                              border:`1.5px solid ${form.priority===p?p==="high"?"#ef4444":p==="medium"?"#f59e0b":"#10b981":"#e5e7eb"}`,
                              background:form.priority===p?p==="high"?"#fef2f2":p==="medium"?"#fffbeb":"#f0fdf4":"#f9fafb",
                              color:form.priority===p?p==="high"?"#dc2626":p==="medium"?"#d97706":"#16a34a":"#9ca3af",
                              cursor:"pointer",fontFamily:"'DM Sans',sans-serif",textTransform:"capitalize" }}>
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:20,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:14,letterSpacing:"0.06em",textTransform:"uppercase" }}>Contact Information</p>
                  <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
                    {[
                      { key:"name",  label:"Full Name *",     placeholder:"Your full name",  type:"text" },
                      { key:"email", label:"Email Address *", placeholder:"your@email.com",  type:"email" },
                      { key:"phone", label:"Phone Number",    placeholder:"+92 300 0000000", type:"tel" },
                    ].map(f=>(
                      <div key={f.key}>
                        <label style={{ fontSize:10,fontWeight:600,color:"#6b7280",fontFamily:"'DM Sans',sans-serif",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.04em" }}>{f.label}</label>
                        <input className="meet-input" type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} />
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:20,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:4,letterSpacing:"0.06em",textTransform:"uppercase" }}>Email Notifications</p>
                  <p style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",marginBottom:12 }}>Who receives the confirmation email?</p>
                  {[
                    ["notifyVendor","Vendor / Company","Company admin"],
                    ["notifyStaff", "All Staff Members","All staff in this company"],
                    ["notifyAdmin", "Super Admin","Platform administrator"],
                  ].map(([key,label,sub])=>(
                    <div key={key} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid #f3f4f6" }}>
                      <div>
                        <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:600,color:"#374151" }}>{label}</p>
                        <p style={{ fontSize:10,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif" }}>{sub}</p>
                      </div>
                      <button onClick={()=>setForm(f=>({...f,[key]:!f[key]}))}
                        style={{ width:44,height:24,borderRadius:12,border:"none",cursor:"pointer",
                          transition:"all 0.2s",position:"relative",flexShrink:0,
                          background:form[key]?"linear-gradient(135deg,#4f46e5,#6366f1)":"#e5e7eb" }}>
                        <span style={{ position:"absolute",top:3,borderRadius:"50%",width:18,height:18,
                          background:"#fff",transition:"left 0.2s",left:form[key]?23:3,
                          boxShadow:"0 1px 3px rgba(0,0,0,0.2)" }}/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4 — single col mobile, 2 cols desktop */}
          {step===4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:20,padding:22,boxShadow:"0 2px 12px rgba(79,70,229,0.06)" }}>
                <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,color:"#6b7280",marginBottom:16,letterSpacing:"0.06em",textTransform:"uppercase" }}>Booking Summary</p>
                {[
                  ["Company",  selectedVendor?.companyName],
                  ["Type",     MEETING_TYPE_LABELS[meetingType]],
                  ["Date",     fmt(selectedDate)],
                  ["Time",     selectedTime],
                  ["Duration", duration],
                  ["Title",    form.title],
                  ["Priority", form.priority],
                  ["Contact",  form.name],
                  ["Email",    form.email],
                  form.phone?["Phone", form.phone]:null,
                ].filter(Boolean).map(([k,v])=>(
                  <div key={k} style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"8px 0",borderBottom:"1px solid #f3f4f6" }}>
                    <span style={{ fontSize:11,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif",flexShrink:0 }}>{k}</span>
                    <span style={{ fontSize:11,fontWeight:600,color:"#1f2937",fontFamily:"'DM Sans',sans-serif",textAlign:"right",maxWidth:"60%",textTransform:"capitalize" }}>{v}</span>
                  </div>
                ))}
              </div>

              <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                <div style={{ background:"#f0f1ff",border:"1.5px solid #e0e7ff",borderRadius:20,padding:18 }}>
                  <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:10,color:"#4f46e5",marginBottom:10,letterSpacing:"0.06em",textTransform:"uppercase" }}>
                    Confirmation emails will be sent to
                  </p>
                  {[
                    [form.notifyVendor,"Vendor / Company Admin"],
                    [form.notifyStaff, "All Staff Members"],
                    [form.notifyAdmin, "Super Admin"],
                    [true,             "You (the customer)"],
                  ].map(([on,label],i)=>(
                    <div key={i} style={{ display:"flex",alignItems:"center",gap:7,padding:"4px 0" }}>
                      <div style={{ width:16,height:16,borderRadius:5,background:on?"#4f46e5":"#e5e7eb",
                        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                        {on && <Icon name="check" size={9} color="#fff" />}
                      </div>
                      <span style={{ fontSize:11,color:on?"#374151":"#9ca3af",fontFamily:"'DM Sans',sans-serif",fontWeight:on?500:400 }}>{label}</span>
                    </div>
                  ))}
                </div>
                {form.description && (
                  <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:18,padding:16 }}>
                    <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:10,color:"#6b7280",marginBottom:6,letterSpacing:"0.06em",textTransform:"uppercase" }}>Description</p>
                    <p style={{ fontSize:12,color:"#6b7280",fontFamily:"'DM Sans',sans-serif",lineHeight:1.7 }}>{form.description}</p>
                  </div>
                )}
                {form.agenda && (
                  <div style={{ background:"#fff",border:"1.5px solid #e8eaff",borderRadius:18,padding:16 }}>
                    <p style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:10,color:"#6b7280",marginBottom:6,letterSpacing:"0.06em",textTransform:"uppercase" }}>Agenda</p>
                    <p style={{ fontSize:12,color:"#6b7280",fontFamily:"'DM Sans',sans-serif",lineHeight:1.7 }}>{form.agenda}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6 pt-5" style={{ borderTop:"1px solid #f3f4f6" }}>
            <button onClick={()=>step>1&&setStep(s=>s-1)}
              style={{ padding:"10px 20px",borderRadius:12,border:"1.5px solid #e5e7eb",
                background:"#fff",color:step===1?"#d1d5db":"#374151",
                fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:12,
                cursor:step===1?"not-allowed":"pointer",transition:"all 0.15s" }}>
              Back
            </button>
            {step<4 ? (
              <button
                onClick={()=>{
                  if(step===1&&(!selectedVendor||!meetingType)) return toast.error("Please select a company and meeting type");
                  if(step===2&&(!selectedDate||!selectedTime)) return toast.error("Please select a date and time");
                  if(step===3&&(!form.title||!form.name||!form.email)) return toast.error("Please fill required fields");
                  setStep(s=>s+1);
                }}
                style={{ padding:"10px 24px",borderRadius:12,border:"none",
                  background:"linear-gradient(135deg,#4f46e5,#6366f1)",color:"#fff",
                  fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:12,cursor:"pointer",
                  boxShadow:"0 4px 14px rgba(79,70,229,0.3)",transition:"all 0.15s" }}>
                Continue
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={submitting}
                style={{ padding:"10px 24px",borderRadius:12,border:"none",
                  background:submitting?"#a5b4fc":"linear-gradient(135deg,#4f46e5,#6366f1)",color:"#fff",
                  fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:12,
                  cursor:submitting?"not-allowed":"pointer",boxShadow:"0 4px 14px rgba(79,70,229,0.3)",
                  display:"flex",alignItems:"center",gap:7 }}>
                {submitting
                  ? <><div style={{ width:13,height:13,border:"2px solid rgba(255,255,255,0.4)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/> Scheduling...</>
                  : <><Icon name="calendar" size={13} color="#fff" /> Confirm Meeting</>
                }
              </button>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Chat;
