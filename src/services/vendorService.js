import api from "./api.js";

export const registerVendor = (data) => api.post("/vendor/register", data);
export const getAllVendors = () => api.get("/vendor/all");
export const getVendorById = (id) => api.get(`/vendor/${id}`);
export const addStaff = (data) => api.post("/vendor/staff/add", data);
export const getMyStaff = () => api.get("/vendor/staff/my");
export const approveVendor = (id) => api.put(`/vendor/approve/${id}`);
export const deleteVendor = (id) => api.delete(`/vendor/${id}`);
export const updateVendor = (id, data) => api.put(`/vendor/update/${id}`, data);
export const createVendorByAdmin = (data) => api.post("/vendor/create-by-admin", data);
export const getVendorStaff = (id) => api.get(`/vendor/staff/${id}`);

// 🆕 Single staff detail for vendor
export const getStaffDetailForVendor = (staffId) =>
  api.get(`/user/vendor/staff/${staffId}`);
//          ☝️ "user" singular kyunki backend mein /api/user hai