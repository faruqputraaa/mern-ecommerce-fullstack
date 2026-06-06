import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:6001/api',
});

// Attach token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle expired session
API.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response?.status === 401) {

      localStorage.removeItem('token');

      window.dispatchEvent(
        new CustomEvent('session-expired')
      );
    }

    return Promise.reject(error);
  }
);

export default API;