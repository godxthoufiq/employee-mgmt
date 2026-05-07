import axios from 'axios'

// MockAPI endpoint - replace with your own MockAPI URL
const BASE_URL = 'https://69fcd57530ad0a6fd1c034b1.mockapi.io'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

export default {
  getAllEmployees: () => api.get('/employees'),
  getEmployee: (id) => api.get(`/employees/${id}`),
  createEmployee: (employee) => api.post('/employees', employee),
  updateEmployee: (id, employee) => api.put(`/employees/${id}`, employee),
  deleteEmployee: (id) => api.delete(`/employees/${id}`)
}
