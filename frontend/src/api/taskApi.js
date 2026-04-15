import axiosInstance from './axiosConfig';

const TASKS_ENDPOINT = '/tasks';

export const taskApi = {
  getAllTasks: () => axiosInstance.get(TASKS_ENDPOINT),

  getTaskById: (id) => axiosInstance.get(`${TASKS_ENDPOINT}/${id}`),

  createTask: (taskData) => axiosInstance.post(TASKS_ENDPOINT, taskData),

  updateTask: (id, taskData) => axiosInstance.put(`${TASKS_ENDPOINT}/${id}`, taskData),

  deleteTask: (id) => axiosInstance.delete(`${TASKS_ENDPOINT}/${id}`),

  getTasksByStatus: (status) => axiosInstance.get(`${TASKS_ENDPOINT}/status/${status}`),

  getTasksByPriority: (priority) => axiosInstance.get(`${TASKS_ENDPOINT}/priority/${priority}`),

  getOverdueTasks: () => axiosInstance.get(`${TASKS_ENDPOINT}/overdue`),

  searchTasks: (keyword) => axiosInstance.get(`${TASKS_ENDPOINT}/search`, { params: { keyword } }),

  completeTask: (id) => axiosInstance.patch(`${TASKS_ENDPOINT}/${id}/complete`),

  getTaskStats: () => axiosInstance.get(`${TASKS_ENDPOINT}/stats`),
};
