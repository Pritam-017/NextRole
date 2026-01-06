import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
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

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
};

export const jobService = {
  getAllJobs: (params) => api.get('/jobs', { params }),
  getJobById: (id) => api.get(`/jobs/${id}`),
  createJob: (data) => api.post('/jobs', data),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
};

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  uploadResume: (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    return api.post('/users/upload-resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const applicationService = {
  applyForJob: (data) => api.post('/applications/apply', data),
  getMyApplications: () => api.get('/applications/my-applications'),
  getJobApplicants: (jobId) => api.get(`/applications/job/${jobId}/applicants`),
  getRecruiterApplications: () => api.get('/applications/recruiter/all'),
  updateApplicationStatus: (applicationId, data) =>
    api.put(`/applications/${applicationId}/status`, data),
};

export const companyService = {
  createCompany: (data) => api.post('/companies', data),
  getMyCompany: () => api.get('/companies/my-company'),
  updateCompany: (data) => api.put('/companies/my-company', data),
  getCompanyJobs: () => api.get('/companies/my-company/jobs'),
  getPublicCompanyProfile: (id) => api.get(`/companies/${id}`),
};

export default api;
