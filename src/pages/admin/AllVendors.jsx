import { useEffect, useState } from "react";
import Layout from "../../components/Layout.jsx";
import {
  getAllVendors,
  approveVendor,
  deleteVendor,
  updateVendor,
  createVendorByAdmin,
} from "../../services/vendorService.js";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
const AllVendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [searchParams] = useSearchParams();
  useEffect(() => {
    const approved = searchParams.get("approved");
    if (approved === "true") {
      toast.success("Vendor approved successfully!");
      fetchVendors();
    } else if (approved === "already") {
      toast("Vendor was already approved!");
    } else if (approved === "error") {
      toast.error("Something went wrong!");
    }
  }, []);
  // Edit modal state
  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", companyName: "", email: "" });

  // Add modal state
  const [addModal, setAddModal] = useState(false);
  const [addData, setAddData] = useState({
    name: "", companyName: "", email: "", password: ""
  });
  const [addLoading, setAddLoading] = useState(false);

  const fetchVendors = async () => {
    try {
      const res = await getAllVendors();
      setVendors(res.data.vendors);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVendors(); }, []);

  const handleApprove = async (id) => {
    setApprovingId(id);
    try {
      await approveVendor(id);
      toast.success("Vendor approve ho gaya!");
      fetchVendors();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error aya!");
    } finally {
      setApprovingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure? This vendor and all associated data will be permanently deleted.")) return;
    setDeletingId(id);
    try {
      await deleteVendor(id);
      toast.success("Vendor deleted");
      fetchVendors();
    } catch (error) {
      toast.error("An error occurred while attempting to delete the vendor.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditOpen = (vendor) => {
    setEditData({
      id: vendor._id,
      companyName: vendor.companyName,
      email: vendor.email,
    });
    setEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateVendor(editData.id, {
        companyName: editData.companyName,
        email: editData.email,
      });
      toast.success("Vendor updated");
      setEditModal(false);
      fetchVendors();
    } catch (error) {
      toast.error("An error occurred while attempting to update the vendor.!");
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setAddLoading(true);
    try {
      await createVendorByAdmin(addData);
      toast.success("Vendor created");
      setAddModal(false);
      setAddData({ name: "", companyName: "", email: "", password: "" });
      fetchVendors();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error !");
    } finally {
      setAddLoading(false);
    }
  };

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div >
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">All Vendors</h1>
          <p className="text-sm text-gray-500 mt-1">A comprehensive directory of all registered organizations</p>
        </div>
        <button
          onClick={() => setAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition"
        >
          + Add Vendor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-gray-800">{vendors.length}</p>
          <p className="text-gray-500 text-sm mt-1">Total Vendors</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-green-600">
            {vendors.filter(v => v.isApproved).length}
          </p>
          <p className="text-gray-500 text-sm mt-1">Approved</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-yellow-600">
            {vendors.filter(v => !v.isApproved).length}
          </p>
          <p className="text-gray-500 text-sm mt-1">Pending</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Company</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Admin</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Registered</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vendors.map((vendor) => (
                <tr key={vendor._id} className="hover:bg-gray-50 transition">
                  <td className="py-4 font-medium text-gray-800">
                    <Link
                      to={`/admin/vendors/${vendor._id}`}
                      className="hover:text-indigo-600 transition-colors cursor-pointer"
                    >
                      {vendor.companyName}
                    </Link>
                  </td>
                  <td className="py-4 text-gray-500">{vendor.email}</td>
                  <td className="py-4 text-gray-500">{vendor.adminId?.name}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${vendor.isApproved
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                      }`}>
                      {vendor.isApproved ? "Approved" : "Pending"}
                    </span>
                  </td>
                  <td className="py-4 text-gray-500">
                    {new Date(vendor.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      {/* Approve button */}
                      {!vendor.isApproved && (
                        <button
                          onClick={() => handleApprove(vendor._id)}
                          disabled={approvingId === vendor._id}
                          className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg transition disabled:opacity-50"
                        >
                          {approvingId === vendor._id ? "..." : "Approve"}
                        </button>
                      )}
                      {/* Edit button */}
                      <button
                        onClick={() => handleEditOpen(vendor)}
                        className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg transition"
                      >
                        Edit
                      </button>
                      {/* Delete button */}
                      <button
                        onClick={() => handleDelete(vendor._id)}
                        disabled={deletingId === vendor._id}
                        className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1.5 rounded-lg transition disabled:opacity-50"
                      >
                        {deletingId === vendor._id ? "..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            {/* Clean and Professional Heading */}
            <h2 className="text-lg font-bold text-gray-900 mb-6">Edit Vendor Details</h2>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={editData.companyName}
                  onChange={(e) => setEditData({ ...editData, companyName: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="type"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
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
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-medium transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Vendor Modal */}
      {addModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            {/* Clean, professional title */}
            <h2 className="text-lg font-bold text-gray-900 mb-6">Add New Vendor</h2>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Admin Name
                </label>
                <input
                  type="text"
                  value={addData.name}
                  onChange={(e) => setAddData({ ...addData, name: e.target.value })}
                  required
                  placeholder="Enter admin full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={addData.companyName}
                  onChange={(e) => setAddData({ ...addData, companyName: e.target.value })}
                  required
                  placeholder="Enter company name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="type"
                  value={addData.email}
                  onChange={(e) => setAddData({ ...addData, email: e.target.value })}
                  required
                  placeholder="company@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={addData.password}
                  onChange={(e) => setAddData({ ...addData, password: e.target.value })}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModal(false)}
                  className="flex-1 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addLoading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-medium transition disabled:opacity-50"
                >
                  {addLoading ? "Creating..." : "Create Vendor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AllVendors;