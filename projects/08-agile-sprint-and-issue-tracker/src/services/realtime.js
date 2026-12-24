const listeners = new Map();
const EVENT_NAME = "taskflow-data-change";
const CHANNEL_NAME = "taskflow-demo-sync-v1";
let channel;

const dispatch = ({ event, payload }) => {
    listeners.get(event)?.forEach((handler) => handler(payload));
};

if (typeof window !== "undefined") {
    window.addEventListener(EVENT_NAME, (message) => dispatch(message.detail));
    window.addEventListener("storage", (event) => {
        if (event.key === "taskflow-demo-data-v1") {
            dispatch({ event: "workspace:reset", payload: { workspaceId: "ws-northstar" } });
            dispatch({ event: "project:updated", payload: {} });
            dispatch({ event: "issue:updated", payload: {} });
            dispatch({ event: "sprint:updated", payload: {} });
            dispatch({ event: "team:updated", payload: {} });
            dispatch({ event: "comment:created", payload: {} });
        }
    });
    if ("BroadcastChannel" in window) {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.addEventListener("message", (message) => dispatch(message.data));
    }
}

export const publishRealtimeEvent = (event, payload) => {
    const message = { event, payload };
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: message }));
        channel?.postMessage(message);
    }
};

const socket = {
    connected: true,
    connect() {
        this.connected = true;
    },
    on(event, handler) {
        if (!listeners.has(event)) listeners.set(event, new Set());
        listeners.get(event).add(handler);
        return this;
    },
    off(event, handler) {
        listeners.get(event)?.delete(handler);
        return this;
    },
};

export const getRealtimeSocket = () => socket;
