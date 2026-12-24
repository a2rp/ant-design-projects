const API_BASE = import.meta.env.VITE_API_BASE || "/api";

export class ApiError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

const request = async (path, options = {}) => {
    let response;
    try {
        response = await fetch(`${API_BASE}${path}`, {
            ...options,
            headers: {
                Accept: "application/json",
                ...(options.body ? { "Content-Type": "application/json" } : {}),
                ...options.headers,
            },
        });
    } catch {
        throw new ApiError("Taskflow could not connect to its local API. Start both the web app and server.", 0);
    }

    if (response.status === 204) return null;
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new ApiError(payload.error || `Request failed (${response.status}).`, response.status);
    }
    return payload;
};

const json = (method, body) => ({ method, body: JSON.stringify(body) });
const queryString = (values = {}) => {
    const params = new URLSearchParams();
    Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") params.set(key, value);
    });
    const search = params.toString();
    return search ? `?${search}` : "";
};

export const api = {
    health: () => request("/health"),
    bootstrap: () => request("/bootstrap"),
    users: () => request("/users"),
    createUser: (values) => request("/users", json("POST", values)),
    updateUser: (userId, values) => request(`/users/${userId}`, json("PATCH", values)),
    resetDemo: () => request("/demo/reset", json("POST", {})),
    projects: () => request("/projects"),
    createProject: (values) => request("/projects", json("POST", values)),
    updateProject: (projectId, values) => request(`/projects/${projectId}`, json("PATCH", values)),
    issues: (filters) => request(`/issues${queryString(filters)}`),
    issue: (issueId) => request(`/issues/${issueId}`),
    createIssue: (values) => request("/issues", json("POST", values)),
    updateIssue: (issueId, values) => request(`/issues/${issueId}`, json("PATCH", values)),
    deleteIssue: (issueId) => request(`/issues/${issueId}`, { method: "DELETE" }),
    sprints: (projectId) => request(`/projects/${projectId}/sprints`),
    createSprint: (projectId, values) => request(`/projects/${projectId}/sprints`, json("POST", values)),
    updateSprint: (sprintId, values) => request(`/sprints/${sprintId}`, json("PATCH", values)),
    comments: (issueId) => request(`/issues/${issueId}/comments`),
    issueActivity: (issueId) => request(`/issues/${issueId}/activity`),
    createComment: (issueId, values) => request(`/issues/${issueId}/comments`, json("POST", values)),
    activity: (limit = 12) => request(`/activity${queryString({ limit })}`),
};
