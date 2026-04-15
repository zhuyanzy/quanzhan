package com.taskmanager.service;

import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;

import java.util.List;
import java.util.Optional;

public interface TaskService {
    List<Task> getAllTasks();
    Optional<Task> getTaskById(Long id);
    Task createTask(Task task);
    Task updateTask(Long id, Task taskDetails);
    boolean deleteTask(Long id);
    List<Task> getTasksByStatus(Task.Status status);
    List<Task> getTasksByPriority(Task.Priority priority);
    List<Task> getOverdueTasks();
    List<Task> searchTasks(String keyword);
    Task completeTask(Long id);
    List<Task> getTasksDueToday();
    TaskStatsDTO getTaskStats();
}
