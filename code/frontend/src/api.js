// src/api.js
import axios from 'axios';

// Use relative path in production (same origin), fallback to localhost for dev
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'nodi-dev-key-2026',
  },
});

// Initiatives
export const getInitiatives = (params) => api.get('/initiatives', { params });
export const getInitiative = (id) => api.get(`/initiatives/${id}`);
export const createInitiative = (data) => api.post('/initiatives', data);
export const updateInitiative = (id, data) => api.put(`/initiatives/${id}`, data);
export const updateInitiativeStatus = (id, status) => api.patch(`/initiatives/${id}/status`, { status });

// Approvals
export const getApprovalRequests = () => api.get('/approvals');
export const submitApprovalRequest = (data) => api.post('/approvals', data);
export const resolveApprovalRequest = (id, action, notes, approver_id) =>
  api.post(`/approvals/${id}/resolve`, { action, notes, approver_id });

// Users
export const getUsers = () => api.get('/users');

// Metrics
export const getMetricsSummary = () => api.get('/metrics/summary');
export const postMetric = (data) => api.post('/metrics', data);

// Tasks
export const getTasks = (params) => api.get('/tasks', { params });
export const getPendingTasks = (agent) => api.get(`/tasks/pending/${agent}`);
export const createTask = (data) => api.post('/tasks', data);
export const updateTaskStatus = (id, status) => api.patch(`/tasks/${id}/status`, { status });
export const updateTaskOutput = (id, output) => api.patch(`/tasks/${id}/output`, { output });

// Messages
export const sendMessage = (data) => api.post('/messages', data);
export const getMessages = (agent) => api.get(`/messages/${agent}`);
export const getMessageThread = (from, to) => api.get(`/messages/thread/${from}/${to}`);
export const getAllMessages = () => api.get('/messages');

// Agents
export const getAgents = () => api.get('/agents');

// Activity / Outputs
export const getActivity = () => api.get('/activity');
export const getActivityFile = (name) => api.get('/activity/file', { params: { name } });

// Logs
export const getLogs = (params) => api.get('/logs', { params });

// Activity Log
// Prospects
export const getProspects = () => api.get('/prospects');
export const getProspectPipeline = () => api.get('/prospects/pipeline');
export const createProspect = (data) => api.post('/prospects', data);
export const updateProspect = (id, data) => api.patch(`/prospects/${id}`, data);
export const assignProspect = (id, agent) => api.post(`/prospects/${id}/assign`, { assigned_agent: agent });
// Responses
export const getResponses = (params) => api.get('/responses', { params });
export const getUnreadResponseCount = () => api.get('/responses/unread/count');
export const markResponseSeen = (id) => api.patch(`/responses/${id}/seen`);
export const handleResponse = (id) => api.post(`/responses/${id}/handle`);
export const escalateResponse = (id) => api.post(`/responses/${id}/escalate`);
// AI Override
export const sendAIReply = (id, message) => api.post(`/prospects/${id}/reply`, { message });
export const toggleOverride = (id, mode) => api.patch(`/prospects/${id}/override`, { override_mode: mode ? 1 : 0 });
export const sendHumanReply = (id, message) => api.post(`/prospects/${id}/human-reply`, { message });
// Finance
export const getFinanceReal = () => api.get('/finance/real');
// Agent logs
export const getAgentActivityLog = (name) => api.get(`/agents/${name}/activity`);
export const getAgentTasks = (name) => api.get(`/agents/${name}/tasks`);
export const getAgentPerformance = (name) => api.get(`/agents/${name}/performance`);
// Activity log (general)
export const getActivityLog = (params) => api.get('/activity-log', { params });
// Approvals v2
export const createApprovalV2 = (data) => api.post('/approvals-v2', data);
export const getApprovalsV2 = (params) => api.get('/approvals-v2', { params });

export default api;
