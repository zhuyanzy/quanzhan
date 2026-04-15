import { useState, useEffect, useCallback } from 'react';
import { Task, TaskCreateRequest, TaskUpdateRequest } from '../types/task';
import { taskApi } from '../api/tasks';

interface UseTasksReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  createTask: (task: TaskCreateRequest) => Promise<boolean>;
  updateTask: (id: number, task: TaskUpdateRequest) => Promise<boolean>;
  deleteTask: (id: number) => Promise<boolean>;
  completeTask: (id: number) => Promise<boolean>;
  searchTasks: (keyword: string) => Promise<void>;
}

export const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await taskApi.getAllTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (task: TaskCreateRequest): Promise<boolean> => {
    try {
      const newTask = await taskApi.createTask(task);
      setTasks((prev) => [...prev, newTask]);
      setError(null);
      return true;
    } catch (err) {
      setError('Failed to create task');
      console.error('Error creating task:', err);
      return false;
    }
  }, []);

  const updateTask = useCallback(async (id: number, task: TaskUpdateRequest): Promise<boolean> => {
    try {
      const updatedTask = await taskApi.updateTask(id, task);
      setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
      setError(null);
      return true;
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
      return false;
    }
  }, []);

  const deleteTask = useCallback(async (id: number): Promise<boolean> => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setError(null);
      return true;
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
      return false;
    }
  }, []);

  const completeTask = useCallback(async (id: number): Promise<boolean> => {
    try {
      const updatedTask = await taskApi.completeTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
      setError(null);
      return true;
    } catch (err) {
      setError('Failed to complete task');
      console.error('Error completing task:', err);
      return false;
    }
  }, []);

  const searchTasks = useCallback(async (keyword: string) => {
    try {
      setLoading(true);
      const data = await taskApi.searchTasks(keyword);
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to search tasks');
      console.error('Error searching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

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
  };
};
