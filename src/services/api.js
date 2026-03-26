import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({ baseURL: BASE })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('jansetu_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('jansetu_token')
      localStorage.removeItem('jansetu_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
}

export const complaintsAPI = {
  submit: (data) => api.post('/complaints', data),
  getAll: (params) => api.get('/complaints', { params }),
  getStats: () => api.get('/complaints/stats'),
  analyze: (text) => api.post('/complaints/analyze', { text }),
  update: (id, data) => api.patch(`/complaints/${id}`, data),
}

export const wardsAPI = {
  getScores: () => api.get('/wards/scores'),
  getWard: (ward) => api.get(`/wards/${ward}`),
}

export const escalationsAPI = {
  getAll: () => api.get('/escalations'),
  assign: (id, data) => api.patch(`/escalations/${id}/assign`, data),
  resolve: (id) => api.patch(`/escalations/${id}/resolve`),
  escalateDM: (id) => api.patch(`/escalations/${id}/escalate-dm`),
}

export const analyticsAPI = {
  overview: () => api.get('/analytics/overview'),
}

export const sentimentAPI = {
  analysis: () => api.get('/sentiment/analysis'),
  analyze: (text) => api.post('/sentiment/analyze', { text }),
}

export const briefAPI = {
  weekly: () => api.get('/brief/weekly'),
}

export default api