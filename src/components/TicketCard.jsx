import { Link } from "react-router-dom";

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

const statusIcons = {
  open: "🟡",
  inprogress: "🔵",
  closed: "🟢",
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleTimeString("en-PK", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const isNew = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  return diff < 24 * 60 * 60 * 1000;
};

const TicketCard = ({ ticket }) => {
  return (
    <Link
      to={`/tickets/${ticket._id}`}
      className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-indigo-100 transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left side */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="font-semibold text-gray-800 text-base">
              {ticket.title}
            </h3>
            {isNew(ticket.createdAt) && (
              <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                New
              </span>
            )}
          </div>
          <p className="text-gray-500 text-sm line-clamp-2">
            {ticket.description}
          </p>
        </div>

        {/* Right side badges */}
        <div className="flex flex-col gap-2 items-end shrink-0">
          <span className={`text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 ${statusColors[ticket.status]}`}>
            {statusIcons[ticket.status]} {ticket.status}
          </span>
          <span className={`text-xs font-medium px-3 py-1 rounded-full ${priorityColors[ticket.priority]}`}>
            {ticket.priority === "high" ? "🔴" : ticket.priority === "medium" ? "🟠" : "⚪"} {ticket.priority}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-50 mt-4 pt-4">
        <div className="flex items-center justify-between flex-wrap gap-3">

          {/* Info chips */}
          <div className="flex items-center gap-3 flex-wrap text-xs">

          {ticket.assignedTo ? (
  <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg font-medium">
    <span>👨‍💼</span>
    <span>
      {ticket.assignedTo.name}
      {ticket.vendorId?.companyName && (
        <span className="text-green-500 font-normal">
          {" "}• {ticket.vendorId.companyName}
        </span>
      )}
      {ticket.vendorId?.adminId?.name && (
        <span className="text-green-400 font-normal text-xs">
          {" "}({ticket.vendorId.adminId.name})
        </span>
      )}
    </span>
  </div>
) : (
  <div className="flex items-center gap-1.5 bg-gray-50 text-gray-400 px-3 py-1.5 rounded-lg">
    <span>👨‍💼</span>
    <span>Unassigned</span>
  </div>
)}

            {/* Customer */}
            <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg font-medium">
              <span>👤</span>
              <span>{ticket.customerId?.name || "N/A"}</span>
            </div>

            {/* Assigned Staff */}
            {ticket.assignedTo ? (
              <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg font-medium">
                <span>👨‍💼</span>
                <span>Staff: {ticket.assignedTo.name}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-gray-50 text-gray-400 px-3 py-1.5 rounded-lg">
                <span>👨‍💼</span>
                <span>Unassigned</span>
              </div>
            )}
          </div>

          {/* Date & Time */}
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span>📅</span>
            <span className="font-medium text-gray-500">
              {formatDate(ticket.createdAt)}
            </span>
            <span>•</span>
            <span>{formatTime(ticket.createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TicketCard;