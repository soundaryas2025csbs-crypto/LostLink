import api from './api'

export const getReports = async () => {
  const response = await api.get('/reports')
  return response.data
}

export const getReport = async (id) => {
  const response = await api.get(`/reports/${id}`)
  return response.data
}

export const createReport = async (report) => {
  const response = await api.post('/reports', report)
  return response.data
}

export const updateReport = async (id, report) => {
  const response = await api.put(`/reports/${id}`, report)
  return response.data
}

export const deleteReport = async (id) => {
  const response = await api.delete(`/reports/${id}`)
  return response.data
}
