/**
 * Axios instance — base URL points to local Django dev server.
 * Phase 2: read from environment variable / config for staging/production.
 */

import axios from 'axios';

// TODO Phase 2: replace with env-var driven config
const BASE_URL = 'http://localhost:8000/api';

export const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 10_000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// Phase 2: add JWT auth interceptor here
// apiClient.interceptors.request.use((config) => {
//   const token = getAuthToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export default apiClient;
