import api from "./api.js";

// export const createTicket = (data) => api.post("/ticket/create", data);
export const createTicket = (data) =>
  api.post("/ticket/create", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const getAllTickets = () => api.get("/ticket/all");
export const getTicketById = (id) => api.get(`/ticket/${id}`);
export const updateTicketStatus = (id, status) =>
  api.put(`/ticket/status/${id}`, { status });
export const assignTicket = (id, staffId) =>
  api.put(`/ticket/assign/${id}`, { staffId });
export const deleteTicket = (id) => api.delete(`/ticket/${id}`);
export const getApprovedVendors = () => api.get("/vendor/approved");
export const getVendorTickets = (vendorId) => api.get(`/ticket/vendor/${vendorId}`);
export const getStaffTickets = (staffId) => api.get(`/ticket/staff/${staffId}`);