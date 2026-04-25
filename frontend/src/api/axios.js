import axios from 'axios'

/**
 * axios.js - configured Axios instance.
 *
 * baseURL: all API calls go to http://localhost:8080/api
 *
 * Request Interceptor:
 *   Before every request, reads JWT from localStorage and adds
 *   "Authorization: Bearer <token>" header automatically.
 *   This means we don't repeat this in every API call.
 *
 * Response Interceptor:
 *   If server returns 401 (token expired) or 403 (forbidden),
 *   automatically clear storage and redirect to login.
 */
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

// Add JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hms_token')
  const publicEndpoints = ['/auth/login', '/auth/register']
  const isPublic = publicEndpoints.some(url => config.url?.includes(url))

  if (token && !isPublic) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => Promise.reject(error))

// Handle auth errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('hms_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
