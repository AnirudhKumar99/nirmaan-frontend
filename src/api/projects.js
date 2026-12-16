import { apiRequest } from './client';

export const projectsApi = {
  list: () => apiRequest('/api/projects'),
  get: (id) => apiRequest(`/api/projects/${id}`),
  getStats: () => apiRequest('/api/stats'),
  create: (data) => apiRequest('/api/projects', { method: 'POST', body: data }),
  update: (id, data) => apiRequest(`/api/projects/${id}`, { method: 'PUT', body: data }),
  updateStage: (id, currentStage) =>
    apiRequest(`/api/projects/${id}/stage`, {
      method: 'PATCH',
      body: { current_stage: currentStage },
    }),
  remove: (id) => apiRequest(`/api/projects/${id}`, { method: 'DELETE' }),
};
