import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface User {
  id: string;
  email: string;
  profile: {
    first_name: string;
    last_name: string;
    role: 'user' | 'admin';
    social_automation_access: boolean;
    mail_agent_access: boolean;
    created_at: string;
    updated_at: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: 'user' | 'admin';
  social_automation_access: boolean;
  mail_agent_access: boolean;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  role?: 'user' | 'admin';
  social_automation_access?: boolean;
  mail_agent_access?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Auth API
export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  create: async (userData: CreateUserData) => {
    const response = await api.post('/users', userData);
    return response.data;
  },

  update: async (id: string, userData: UpdateUserData) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

// Contact API
export const contactAPI = {
  submit: async (formData: ContactFormData) => {
    const response = await api.post('/contact', formData);
    return response.data;
  },
};

export default api;