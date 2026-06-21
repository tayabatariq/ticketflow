import { useEffect, useState } from "react";
import Layout from "../../components/Layout.jsx";
import {
  getAllUsers,
  deleteUser,
  updateStaff,
  createStaffByAdmin,
} from "../../services/userService.js";
import { getAllVendors } from "../../services/vendorService.js";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const AllStaff = () => {
  const [staff, setStaff] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
const navigate = useNavigate();
  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState({
    id: "", name: "", email: "", vendorId: ""
  });

  const [addModal, setAddModal] = useState(false);
  const [addData, setAddData] = useState({
    name: "", email: "", password: "", vendorId: ""
  });
  const [addLoading, setAddLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [usersRes, vendorsRes] = await Promise.all([
        getAllUsers(),
        getAllVendors(),
      ]);
      const staffOnly = usersRes.data.users.filter((u) => u.role === "staff");
      setStaff(staffOnly);
      setVendors(vendorsRes.data.vendors);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Staff member delete ho jaayega!")) return;
    setDeletingId(id);
    try {
      await deleteUser(id);
      toast.success("Staff delete ho gaya!");
      fetchData();
    } catch (error) {
      toast.error("Delete mein error aya!");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditOpen = (member) => {
    setEditData({
      id: member._id,
      name: member.name,
      email: member.email,
      vendorId: member.vendorId?._id || "",
    });
    setEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateStaff(editData.id, {
        name: editData.name,
        email: editData.email,
        vendorId: editData.vendorId,
      });
      toast.success("Staff update ho gaya!");
      setEditModal(false);
      fetchData();
    } catch (error) {
      toast.error("Update mein error aya!");
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!addData.vendorId) return toast.error("Vendor select karein!");
    setAddLoading(true);
    try {
      await createStaffByAdmin(addData);
      toast.success("Staff create ho gaya!");
      setAddModal(false);
      setAddData({ name: "", email: "", password: "", vendorId: "" });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error aya!");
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
        <div>
          <h1 className="text-2xl font-bold text-gray-800">All Staff</h1>
          {/* <p className="text-gray-500 mt-1">Sab vendors ke staff members</p> */}
          <p className="text-sm text-gray-500 mt-1">Manage personnel across all vendor organizations</p>
        </div>
        <button
          onClick={() => setAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition"
        >
          + Add Staff
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-gray-800">{staff.length}</p>
          <p className="text-gray-500 text-sm mt-1">Total Staff Members</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-indigo-600">
            {[...new Set(staff.map((s) => s.vendorId?._id).filter(Boolean))].length}
          </p>
          <p className="text-gray-500 text-sm mt-1">Vendors with Staff</p>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        {staff.length === 0 ? (
          <p className="text-center text-gray-400 py-8">Koi staff nahi hai abhi</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Staff Member</th>
                  <th className="pb-3 font-medium">Email</th>
                  <th className="pb-3 font-medium">Vendor (Company)</th>
                  <th className="pb-3 font-medium">Joined</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {staff.map((member) => (
                  <tr key={member._id} className="hover:bg-gray-50 transition"   onClick={() => navigate(`/admin/staff/${member._id}`)}>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-indigo-600 font-bold text-sm">
                            {member.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-gray-800">
                          {member.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-500">{member.email}</td>
                    <td className="py-4">
                      {member.vendorId ? (
                        <span className="bg-purple-50 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">
                          {member.vendorId.companyName}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">N/A</span>
                      )}
                    </td>
                    <td className="py-4 text-gray-500">
                      {new Date(member.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditOpen(member)}
                          className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(member._id)}
                          disabled={deletingId === member._id}
                          className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1.5 rounded-lg transition disabled:opacity-50"
                        >
                          {deletingId === member._id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Staff Edit Karein</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Vendor Change Karein
                </label>
                <select
                  value={editData.vendorId}
                  onChange={(e) => setEditData({ ...editData, vendorId: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                >
                  <option value="">Select a Vendor</option>
                  {vendors.filter(v => v.isApproved).map((vendor) => (
                    <option key={vendor._id} value={vendor._id}>
                      {vendor.companyName}
                    </option>
                  ))}
                </select>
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
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {addModal && (
       <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
    {/* Clean and crisp professional title */}
    <h2 className="text-lg font-bold text-gray-900 mb-6">Add New Staff Member</h2>
    
    <form onSubmit={handleAddSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input
          type="text"
          value={addData.name}
          onChange={(e) => setAddData({ ...addData, name: e.target.value })}
          required
          placeholder="Enter full name"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          type="email"
          value={addData.email}
          onChange={(e) => setAddData({ ...addData, email: e.target.value })}
          required
          placeholder="staff.name@example.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
        <input
          type="password"
          value={addData.password}
          onChange={(e) => setAddData({ ...addData, password: e.target.value })}
          required
          placeholder="••••••••"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Assign Vendor
        </label>
        <select
          value={addData.vendorId}
          onChange={(e) => setAddData({ ...addData, vendorId: e.target.value })}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
        >
          <option value="">-- Select a vendor --</option>
          {vendors.filter(v => v.isApproved).map((vendor) => (
            <option key={vendor._id} value={vendor._id}>
              {vendor.companyName}
            </option>
          ))}
        </select>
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
          {addLoading ? "Creating..." : "Create Member"}
        </button>
      </div>
    </form>
  </div>
</div>
      )}
    </Layout>
  );
};

export default AllStaff;