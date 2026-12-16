import { apiRequest } from './client';

export const affiliatesApi = {
  list: () => apiRequest('/api/affiliates'),
  create: (data) => apiRequest('/api/affiliates', { method: 'POST', body: data }),
  update: (id, data) => apiRequest(`/api/affiliates/${id}`, { method: 'PUT', body: data }),
  remove: (id) => apiRequest(`/api/affiliates/${id}`, { method: 'DELETE' }),
  listTransactions: (id) => apiRequest(`/api/affiliates/${id}/transactions`),
};
