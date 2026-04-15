import api from '../lib/axios'

const TASKS_ENDPOINT = '/tasks'

export const taskService = {
  getAllTasks: async () => {
    const response = await api.get(TASKS_ENDPOINT)
    return response.data
  },

  getTaskById: async (id) => {
    const response = await api.get(`${TASKS_ENDPOINT}/${id}`)
    return response.data
  },

  createTask: async (taskData) => {
    const response = await api.post(TASKS_ENDPOINT, taskData)
    return response.data
  },

  updateTask: async (id, taskData) => {
    const response = await api.put(`${TASKS_ENDPOINT}/${id}`, taskData)
    return response.data
  },

  deleteTask: async (id) => {
    return await api.delete(`${TASKS_ENDPOINT}/${id}`)
  },

  getTasksByStatus: async (status) => {
    const response = await api.get(`${TASKS_ENDPOINT}/status/${status}`)
    return response.data
  },

  completeTask: async (id) => {
    const response = await api.patch(`${TASKS_ENDPOINT}/${id}/complete`)
    return response.data
  },

  getTaskStats: async () => {
    const response = await api.get(`${TASKS_ENDPOINT}/stats`)
    return response.data
  },

  searchTasks: async (keyword) => {
    const response = await api.get(`${TASKS_ENDPOINT}/search`, {
      params: { keyword }
    })
    return response.data
  },
}
