import { useEffect, useState } from "react";
import Layout from "../../components/Layout.jsx";
import TicketCard from "../../components/TicketCard.jsx";
import { getAllTickets } from "../../services/ticketService.js";

const statusTabs = ["all", "open", "inprogress", "closed"];

const AllTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllTickets()
      .then((res) => setTickets(res.data.tickets))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = tickets
    .filter((t) => filter === "all" || t.status === filter)
    .filter((t) =>
      search === "" ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.customerId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      t.vendorId?.companyName?.toLowerCase().includes(search.toLowerCase())
    );

  const counts = {
    all: tickets.length,
    open: tickets.filter(t => t.status === "open").length,
    inprogress: tickets.filter(t => t.status === "inprogress").length,
    closed: tickets.filter(t => t.status === "closed").length,
  };

  return (
    <Layout>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Tickets</h1>
        <p className="text-gray-500 mt-1"> Overview of all support tickets</p>

      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 m">
        {[
          { label: "Total", count: counts.all, color: "bg-indigo-500" },
          { label: "Open", count: counts.open, color: "bg-yellow-500" },
          { label: "In Progress", count: counts.inprogress, color: "bg-blue-500" },
          { label: "Closed", count: counts.closed, color: "bg-green-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className={`w-8 h-8 ${s.color} rounded-lg mb-2`}></div>
            <p className="text-xl font-bold text-gray-800">{s.count}</p>
            <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by title, customer, company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        />

        {/* Filter tabs */}
        <div className="flex gap-2">
          {statusTabs.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${
                filter === status
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {status === "all" ? "All" : status}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                filter === status
                  ? "bg-white/20 text-white"
                  : "bg-gray-100 text-gray-500"
              }`}>
                {counts[status]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tickets List */}
      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-3">🎫</p>
          <p className="text-gray-500 font-medium">Koi ticket nahi mila</p>
          <p className="text-gray-400 text-sm mt-1">Filter ya search change karein</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((ticket) => (
            <TicketCard key={ticket._id} ticket={ticket} />
          ))}
        </div>
      )}
    </Layout>
  );
};

export default AllTickets;