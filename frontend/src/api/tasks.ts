import axiosInstance from '../api/axios';
import { Task, TaskCreateRequest, TaskUpdateRequest, Result } from '../types/task';

const TASKS_ENDPOINT = '/tasks';

export const taskApi = {
  getAllTasks: async (): Promise<Task[]> => {
    const response = await axiosInstance.get<Result<Task[]>>(TASKS_ENDPOINT);
    return response.data.data;
  },

  getTaskById: async (id: number): Promise<Task> => {
    const response = await axiosInstance.get<Result<Task>>(`${TASKS_ENDPOINT}/${id}`);
    return response.data.data;
  },

  createTask: async (task: TaskCreateRequest): Promise<Task> => {
    const response = await axiosInstance.post<Result<Task>>(TASKS_ENDPOINT, task);
    return response.data.data;
  },

  updateTask: async (id: number, task: TaskUpdateRequest): Promise<Task> => {
    const response = await axiosInstance.put<Result<Task>>(`${TASKS_ENDPOINT}/${id}`, task);
    return response.data.data;
  },

  deleteTask: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${TASKS_ENDPOINT}/${id}`);
  },

  completeTask: async (id: number): Promise<Task> => {
    const response = await axiosInstance.patch<Result<Task>>(`${TASKS_ENDPOINT}/${id}/complete`);
    return response.data.data;
  },

  getTasksByStatus: async (status: string): Promise<Task[]> => {
    const response = await axiosInstance.get<Result<Task[]>>(`${TASKS_ENDPOINT}/status/${status}`);
    return response.data.data;
  },

  getTasksByPriority: async (priority: string): Promise<Task[]> => {
    const response = await axiosInstance.get<Result<Task[]>>(`${TASKS_ENDPOINT}/priority/${priority}`);
    return response.data.data;
  },

  getOverdueTasks: async (): Promise<Task[]> => {
    const response = await axiosInstance.get<Result<Task[]>>(`${TASKS_ENDPOINT}/overdue`);
    return response.data.data;
  },

  searchTasks: async (keyword: string): Promise<Task[]> => {
    const response = await axiosInstance.get<Result<Task[]>>(`${TASKS_ENDPOINT}/search`, {
      params: { keyword },
    });
    return response.data.data;
  },

  getTasksDueToday: async (): Promise<Task[]> => {
    const response = await axiosInstance.get<Result<Task[]>>(`${TASKS_ENDPOINT}/due-today`);
    return response.data.data;
  },
};
