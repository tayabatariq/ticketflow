import { useEffect, useState } from "react";
import Layout from "../../components/Layout.jsx";
import { getMyStaff, addStaff } from "../../services/vendorService.js";
import { deleteUser, updateStaff } from "../../services/userService.js";
import { toast } from "react-hot-toast";

const ManageStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const [addModal, setAddModal] = useState(false);
  const [addData, setAddData] = useState({ name: "", email: "", password: "" });
  const [addLoading, setAddLoading] = useState(false);

  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", name: "", email: "" });
  const [editLoading, setEditLoading] = useState(false);

  const fetchStaff = async () => {
    try {
      const res = await getMyStaff();
      setStaff(res.data.staff);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStaff(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAddLoading(true);
    try {
      await addStaff(addData);
      toast.success("Staff member add ho gaya!");
      setAddModal(false);
      setAddData({ name: "", email: "", password: "" });
      fetchStaff();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error aya!");
    } finally {
      setAddLoading(false);
    }
  };

  const handleEditOpen = (member) => {
    setEditData({ id: member._id, name: member.name, email: member.email });
    setEditModal(true);
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    try {
      await updateStaff(editData.id, {
        name: editData.name,
        email: editData.email,
      });
      toast.success("Staff update ho gaya!");
      setEditModal(false);
      fetchStaff();
    } catch (error) {
      toast.error("Update mein error aya!");
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Staff member delete ho jaayega!")) return;
    setDeletingId(id);
    try {
      await deleteUser(id);
      toast.success("Staff delete ho gaya!");
      fetchStaff();
    } catch (error) {
      toast.error("Delete mein error aya!");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div  className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div> 
          <h1 className="text-2xl font-bold text-gray-800">Manage Staff</h1>
          <p className="text-gray-500 mt-1">Apni team manage karein</p>
        </div>
        <button
          onClick={() => setAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition"
        >
          + Add Staff
        </button>
        </div>

      </div>

      {/* Stats */}
      {/* <div className="grid  grid-cols-3 gap-4 mb-6"> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-gray-800">{staff.length}</p>
          <p className="text-gray-500 text-sm mt-1">Total Staff</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-green-600">{staff.length}</p>
          <p className="text-gray-500 text-sm mt-1">Active Members</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-bold text-indigo-600">
            {new Date().toLocaleDateString("en-PK", { month: "short", year: "numeric" })}
          </p>
          <p className="text-gray-500 text-sm mt-1">Current Month</p>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Staff Members ({staff.length})
        </h2>

        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : staff.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">👨‍💼</p>
            <p className="text-gray-500 font-medium">Koi staff nahi hai abhi</p>
            <p className="text-gray-400 text-sm mt-1 mb-4">
              Staff add karein taake tickets assign kar sakein
            </p>
            <button
              onClick={() => setAddModal(true)}
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
            >
              + Pehla Staff Add Karein
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Staff Member</th>
                  <th className="pb-3 font-medium">Email</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Joined</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {staff.map((member) => (
                  <tr key={member._id} className="hover:bg-gray-50 transition">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-indigo-600 font-bold">
                            {member.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{member.name}</p>
                          <p className="text-xs text-gray-400">ID: {member._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-gray-500">{member.email}</td>
                    <td className="py-4">
                      <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                        Staff
                      </span>
                    </td>
                    <td className="py-4 text-gray-500">
                      {new Date(member.createdAt).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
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

      {/* Add Modal */}
      {addModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800">Naya Staff Add Karein</h2>
              <button
                onClick={() => setAddModal(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={addData.name}
                  onChange={(e) => setAddData({ ...addData, name: e.target.value })}
                  required
                  placeholder="Staff ka naam"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={addData.email}
                  onChange={(e) => setAddData({ ...addData, email: e.target.value })}
                  required
                  placeholder="staff@email.com"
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
                  {addLoading ? "Add ho raha hai..." : "Staff Add Karein"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800">Staff Edit Karein</h2>
              <button
                onClick={() => setEditModal(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleEdit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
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
                  disabled={editLoading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-medium transition disabled:opacity-50"
                >
                  {editLoading ? "Update ho raha hai..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ManageStaff;