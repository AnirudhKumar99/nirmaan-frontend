import { apiRequest, getAuthToken } from './client';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const attachmentsApi = {
  list: (projectId) => apiRequest(`/api/projects/${projectId}/attachments`),
  upload: (projectId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiRequest(`/api/projects/${projectId}/attachments`, {
      method: 'POST',
      body: formData,
    });
  },
  remove: (attachmentId) =>
    apiRequest(`/api/attachments/${attachmentId}`, { method: 'DELETE' }),
  downloadUrl: (attachmentId) => {
    const token = getAuthToken();
    const qs = token ? `?token=${encodeURIComponent(token)}` : '';
    return `${API_BASE}/api/attachments/${attachmentId}/download${qs}`;
  },
};
