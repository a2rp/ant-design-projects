import { io } from "socket.io-client";

let socket;

export const getRealtimeSocket = () => {
    if (!socket) {
        socket = io(import.meta.env.VITE_SOCKET_URL || window.location.origin, {
            autoConnect: false,
            path: "/socket.io",
            transports: ["websocket", "polling"],
        });
    }
    if (!socket.connected) socket.connect();
    return socket;
};
