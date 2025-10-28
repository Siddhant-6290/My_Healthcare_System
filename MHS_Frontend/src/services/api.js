import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User APIs
export const userAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (credentials) => api.post('/users/login', credentials),
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
};


// Patient APIs
export const patientAPI = {
  register: (patientData) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return api.post('/patients', patientData, {
      headers: {
        'userId': user.userId || user.id
      }
    });
  },
  getAll: () => api.get('/patients'),
  getById: (id) => api.get(`/patients/${id}`),
  update: (id, patientData) => api.put(`/patients/${id}`, patientData),
  delete: (id) => api.delete(`/patients/${id}`),
  getByName: (name) => api.get(`/patients/search?name=${name}`),
  getByUserId: (userId) => api.get(`/patients/user/${userId}`),
  getTestResults: (patientName) => api.get(`/patients/results?patientName=${patientName}`),
};

// Diagnostic Center APIs
export const centerAPI = {
  create: (centerData) => api.post('/centers', centerData),
  getAll: () => api.get('/centers'),
  getById: (id) => api.get(`/centers/${id}`),
  update: (id, centerData) => api.put(`/centers/${id}`, centerData),
  delete: (id) => api.delete(`/centers/${id}`),
  getTests: (id) => api.get(`/centers/${id}/tests`),
};

// Diagnostic Test APIs
export const testAPI = {
  create: (testData) => api.post('/tests', testData),
  getAll: () => api.get('/tests'),
  getById: (id) => api.get(`/tests/${id}`),
  update: (id, testData) => api.put(`/tests/${id}`, testData),
  delete: (id) => api.delete(`/tests/${id}`),
  search: (name) => api.get(`/tests/search?name=${name}`),
};

// Appointment APIs
export const appointmentAPI = {
  create: (appointmentData) => api.post('/appointments', appointmentData),
  getAll: () => api.get('/appointments'),
  getById: (id) => api.get(`/appointments/${id}`),
  updateStatus: (id, status) => api.put(`/appointments/${id}/status`, status),
  delete: (id) => api.delete(`/appointments/${id}`),
  getByPatient: (patientId) => api.get(`/appointments/patient/${patientId}`),
  getByStatus: (status) => api.get(`/appointments/status/${status}`),
  searchByPatientName: (name) => api.get(`/appointments/search?patientName=${name}`),
};

// Test Result APIs
export const testResultAPI = {
  create: (resultData) => api.post('/test-results', resultData),
  getAll: () => api.get('/test-results'),
  getById: (id) => api.get(`/test-results/${id}`),
  update: (id, resultData) => api.put(`/test-results/${id}`, resultData),
  delete: (id) => api.delete(`/test-results/${id}`),
  getByAppointment: (appointmentId) => api.get(`/test-results/appointment/${appointmentId}`),
};

export default api;



