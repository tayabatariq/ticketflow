import { io } from "socket.io-client";

const socket = io("https://ticketflow-backend-one.vercel.app/:", {
  autoConnect: false,
});

export default socket;