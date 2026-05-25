import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_SERVER_URL || 'https://ai-based-traffic-management-uvyi.onrender.com';

export const socket = io(URL, {
  autoConnect: false
});
