import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_APP_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;