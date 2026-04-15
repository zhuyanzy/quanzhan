import { useState, useEffect, useCallback } from 'react';
import { taskApi } from '../api/taskApi';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskApi.getAllTasks();
      setTasks(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = useCallback(async (taskData) => {
    try {
      const response = await taskApi.createTask(taskData);
      setTasks((prev) => [...prev, response.data]);
      return { success: true, data: response.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const response = await taskApi.updateTask(id, taskData);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? response.data : task))
      );
      return { success: true, data: response.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const completeTask = useCallback(async (id) => {
    try {
      const response = await taskApi.completeTask(id);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? response.data : task))
      );
      return { success: true, data: response.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to complete task';
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const searchTasks = useCallback(async (keyword) => {
    setLoading(true);
    try {
      const response = await taskApi.searchTasks(keyword);
      setTasks(response.data || []);
      return { success: true, data: response.data };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to search tasks';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    searchTasks,
    clearError,
  };
};
