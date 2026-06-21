import api from "./api.js";

export const sendMessage = (ticketId, message) =>
  api.post(`/message/${ticketId}`, { message });

export const getMessages = (ticketId) =>
  api.get(`/message/${ticketId}`);