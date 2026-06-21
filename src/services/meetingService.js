import api from "./api.js";

// Customer
export const createMeeting    = (data)   => api.post("/meetings", data);
export const getMyMeetings     = ()       => api.get("/meetings/my");

// Vendor
export const getVendorMeetings = ()       => api.get("/meetings/vendor");

// Admin
export const getAllMeetings    = (params) => api.get("/meetings/all", { params });

// Shared
export const getMeetingById    = (id)     => api.get(`/meetings/${id}`);
export const updateMeetingStatus = (id, status, cancelReason) =>
  api.patch(`/meetings/${id}/status`, { status, cancelReason });
export const deleteMeeting     = (id)     => api.delete(`/meetings/${id}`);
