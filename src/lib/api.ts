import axios from 'axios';

// Backend URL (Make sure backend server is running)
const API_URL = 'http://localhost:5000/api/';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Add Token to every request
api.interceptors.request.use(
  (config) => {
    const userStr = localStorage.getItem('aasmo_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 (Unauthorized) - Auto Logout
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('aasmo_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;