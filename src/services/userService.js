import api from "./api.js";

export const getAllUsers = () => api.get("/user/all");
export const deleteUser = (id) => api.delete(`/user/${id}`);
export const updateStaff = (id, data) => api.put(`/user/update-staff/${id}`, data);
export const createStaffByAdmin = (data) => api.post("/user/create-staff", data);

export const getUserById = (id) => api.get(`/user/${id}`);
export const getCustomerTickets = (customerId) => api.get(`/ticket/customer/${customerId}`);
export const updateUser = (id, data) => api.put(`/user/update-staff/${id}`, data);

export const getProfile = () => api.get("/user/profile");
export const updateProfile = (data) => api.put("/user/profile", data);
export const uploadProfileImage = (formData) =>
  api.post("/user/profile/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });