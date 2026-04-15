import { useState, useEffect } from 'react'
import { taskService } from '../services/taskService'

export const useTaskStats = (tasks) => {
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completionRate: 0,
  })

  useEffect(() => {
    if (tasks.length > 0) {
      const totalTasks = tasks.length
      const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length
      const pendingTasks = tasks.filter(t => t.status === 'PENDING').length
      const inProgressTasks = tasks.filter(t => t.status === 'IN_PROGRESS').length
      const completionRate = totalTasks > 0 ? (completedTasks / totalTasks * 100).toFixed(1) : 0

      setStats({
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        completionRate,
      })
    }
  }, [tasks])

  return stats
}
