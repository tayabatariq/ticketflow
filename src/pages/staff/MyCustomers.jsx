import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import Layout from "../../components/Layout.jsx";
import { getMyCustomers } from "../../services/customerService.js";
const MyCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await getMyCustomers();
      setCustomers(res.data.customers || []);
      setFilteredCustomers(res.data.customers || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Customers load nahi ho sake"
      );
    } finally {
      setLoading(false);
    }
  };

  // Search filter
  useEffect(() => {
    if (!search.trim()) {
      setFilteredCustomers(customers);
    } else {
      const filtered = customers.filter(
        (c) =>
          c.name?.toLowerCase().includes(search.toLowerCase()) ||
          c.email?.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredCustomers(filtered);
    }
  }, [search, customers]);

  // Stats
  const totalCustomers = customers.length;
  const totalOpenTickets = customers.reduce(
    (sum, c) => sum + (c.openTickets || 0),
    0
  );
  const totalInProgress = customers.reduce(
    (sum, c) => sum + (c.inProgressTickets || 0),
    0
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
        <Layout>   
        
    
    <div className="p-8 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Customers</h1>
        <p className="text-gray-600 mt-1">
          Customers from tickets assigned to you
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <p className="text-4xl font-bold text-gray-900">{totalCustomers}</p>
          <p className="text-gray-600 text-sm mt-1">Total Customers</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <p className="text-4xl font-bold text-yellow-600">
            {totalOpenTickets}
          </p>
          <p className="text-gray-600 text-sm mt-1">Open Tickets</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <p className="text-4xl font-bold text-blue-600">{totalInProgress}</p>
          <p className="text-gray-600 text-sm mt-1">In Progress</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <i className="ri-search-line text-gray-400 text-xl"></i>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <div className="p-12 text-center">
            <i className="ri-user-search-line text-6xl text-gray-300"></i>
            <p className="text-gray-500 mt-4 text-lg">
              {search ? "Koi customer nahi mila" : "Abhi koi customer assigned nahi hai"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Customer
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Email
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                    Total Tickets
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                    Open
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                    In Progress
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                    Closed
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer._id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition"
                  >
                    {/* Customer Name + Avatar */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {customer.profileImage ? (
                          <img
                            src={customer.profileImage}
                            alt={customer.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                            {customer.name?.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="font-medium text-gray-900">
                          {customer.name}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 text-gray-600">
                      {customer.email}
                    </td>

                    {/* Total Tickets */}
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold text-gray-900">
                        {customer.totalTickets}
                      </span>
                    </td>

                    {/* Open */}
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                        {customer.openTickets}
                      </span>
                    </td>

                    {/* In Progress */}
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        {customer.inProgressTickets}
                      </span>
                    </td>

                    {/* Closed */}
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        {customer.closedTickets}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4 text-center">
                      <Link
                        to={`/staff/customers/${customer._id}`}
                        className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
     </Layout>
  );
};

export default MyCustomers;