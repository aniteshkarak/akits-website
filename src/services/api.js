import axios from 'axios';

/**
 * Centralized Axios instance prepared for future MERN backend integration.
 * Set VITE_API_BASE_URL in your .env file (default: http://localhost:5000/api).
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Future backend integration endpoints (MERN Phase 2):
 * - POST   /enquiries       -> Store contact/quote enquiry in MongoDB & notify team
 * - GET    /services        -> Dynamic service catalog management
 * - GET    /projects        -> Dynamic portfolio & case study management
 * - GET    /blogs           -> Blog & SEO content management
 * - POST   /auth/login      -> Admin dashboard authentication
 * - POST   /uploads         -> Media and creative asset uploads
 */

export async function submitEnquiry(payload) {
  const isBackendConnected = Boolean(import.meta.env.VITE_ENABLE_BACKEND === 'true');

  if (!isBackendConnected) {
    // Frontend-only phase: simulate network delay cleanly without fabricating server persistence.
    await new Promise((resolve) => setTimeout(resolve, 700));
    return {
      mode: 'demo',
      submittedAt: new Date().toISOString(),
      payload,
    };
  }

  const response = await apiClient.post('/enquiries', payload);
  return {
    mode: 'live',
    data: response.data,
  };
}
