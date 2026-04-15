import { useState, useCallback } from 'react'
import { taskService } from '../services/taskService'

export const useTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const data = await taskService.getAllTasks()
      setTasks(data)
    } catch (err) {
      setError('Failed to fetch tasks')
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const createTask = useCallback(async (taskData) => {
    try {
      setError('')
      const newTask = await taskService.createTask(taskData)
      setTasks(prev => [...prev, newTask])
      return true
    } catch (err) {
      setError('Failed to create task')
      console.error('Error creating task:', err)
      return false
    }
  }, [])

  const updateTask = useCallback(async (id, taskData) => {
    try {
      setError('')
      const updatedTask = await taskService.updateTask(id, taskData)
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task))
      return true
    } catch (err) {
      setError('Failed to update task')
      console.error('Error updating task:', err)
      return false
    }
  }, [])

  const deleteTask = useCallback(async (id) => {
    try {
      setError('')
      await taskService.deleteTask(id)
      setTasks(prev => prev.filter(task => task.id !== id))
    } catch (err) {
      setError('Failed to delete task')
      console.error('Error deleting task:', err)
    }
  }, [])

  const completeTask = useCallback(async (id) => {
    try {
      setError('')
      const updatedTask = await taskService.completeTask(id)
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task))
    } catch (err) {
      setError('Failed to complete task')
      console.error('Error completing task:', err)
    }
  }, [])

  const clearError = useCallback(() => {
    setError('')
  }, [])

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    clearError,
  }
}
