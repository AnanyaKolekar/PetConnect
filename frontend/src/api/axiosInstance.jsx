import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const assetsBaseUrl =
  import.meta.env.VITE_ASSET_URL || apiBaseUrl.replace(/\/api\/?$/, '');

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: false,
});

apiClient.interceptors.request.use((config) => {
  const storedUser = localStorage.getItem('pc_user');
  if (storedUser) {
    const { token } = JSON.parse(storedUser);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default apiClient;

