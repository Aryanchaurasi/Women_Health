import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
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

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  loginUser: (credentials) => api.post('/auth/user/login', credentials),
  loginDoctor: (credentials) => api.post('/auth/doctor/login', credentials),
  registerUser: (userData) => api.post('/auth/user/register', userData),
  registerDoctor: (doctorData) => api.post('/auth/doctor/register', doctorData),
};

// AI API
export const aiAPI = {
  askAI: (message, context) => api.post('/ai/ask', { message, context }),
  detectRisk: (symptoms, healthData, riskType) => 
    api.post('/ai/detect-risk', { symptoms, healthData, riskType }),
  healthChat: (message, healthHistory) => 
    api.post('/ai/health-chat', { message, healthHistory }),
};

// Health API
export const healthAPI = {
  logHealth: (logData) => api.post('/health/log', logData),
  getHealthLogs: (userId, type) => api.get(`/health/logs/${userId}?type=${type}`),
  getRiskAssessment: (userId, type) => api.get(`/health/risk/${userId}/${type}`),
};

// Doctor API
export const doctorAPI = {
  getDoctors: () => api.get('/doctors'),
  getDoctorsBySpecialization: (specialization) => 
    api.get(`/doctors/specialization/${specialization}`),
  bookAppointment: (appointmentData) => api.post('/appointments', appointmentData),
  getAppointments: (userId) => api.get(`/appointments/user/${userId}`),
};

// Chat API
export const chatAPI = {
  sendMessage: (messageData) => api.post('/chat/send', messageData),
  getMessages: (userId, receiverId) => 
    api.get(`/chat/messages/${userId}/${receiverId}`),
  getChatList: (userId) => api.get(`/chat/list/${userId}`),
};

export default api;