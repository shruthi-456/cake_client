import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export const auth = {
  signup: (userData) => api.post('/signup', userData),
  login: (credentials) => api.post('/login', credentials),
};

export const orders = {
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  create: (orderData) => api.post('/orders', orderData),
  update: (id, orderData) => api.put(`/orders/${id}`, orderData),
  delete: (id) => api.delete(`/orders/${id}`),
};

export const designs = {
  getAll: () => api.get('/designs'),
  getById: (id) => api.get(`/designs/${id}`),
  create: (designData) => api.post('/designs', designData),
  update: (id, designData) => api.put(`/designs/${id}`, designData),
  delete: (id) => api.delete(`/designs/${id}`),
};

export const flavors = {
  getAll: () => api.get('/flavors'),
  getById: (id) => api.get(`/flavors/${id}`),
  create: (flavorData) => api.post('/flavors', flavorData),
  update: (id, flavorData) => api.put(`/flavors/${id}`, flavorData),
  delete: (id) => api.delete(`/flavors/${id}`),
};

export default api;