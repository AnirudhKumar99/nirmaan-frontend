import { apiRequest } from './client';

export const authApi = {
  login: (credentials) =>
    apiRequest('/api/auth/login', { method: 'POST', body: credentials }),
  register: (payload) =>
    apiRequest('/api/auth/register', { method: 'POST', body: payload }),
  me: () => apiRequest('/api/auth/me'),
};
