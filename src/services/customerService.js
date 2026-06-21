import api from "./api.js";

// Staff ke assigned customers ki list
export const getMyCustomers = () => api.get("/user/staff/my-customers");
//                                          ☝️ "user" singular kar dein

// Single customer detail (staff ke liye)
export const getMyCustomerDetail = (customerId) =>
  api.get(`/user/staff/customer/${customerId}`);
//          ☝️ "user" singular