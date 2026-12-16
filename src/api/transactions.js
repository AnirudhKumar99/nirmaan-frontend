import { apiRequest } from './client';

export const transactionsApi = {
  list: (projectId) => apiRequest(`/api/projects/${projectId}/transactions`),
  create: (projectId, data) =>
    apiRequest(`/api/projects/${projectId}/transactions`, {
      method: 'POST',
      body: data,
    }),
  update: (projectId, txId, data) =>
    apiRequest(`/api/projects/${projectId}/transactions/${txId}`, {
      method: 'PUT',
      body: data,
    }),
  remove: (projectId, txId) =>
    apiRequest(`/api/projects/${projectId}/transactions/${txId}`, {
      method: 'DELETE',
    }),
};
