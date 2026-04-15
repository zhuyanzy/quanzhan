package com.taskmanager.service;

import com.taskmanager.dto.TaskDTO;
import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;

import java.util.List;

public interface TaskService {

    List<TaskDTO> getAllTasks();

    TaskDTO getTaskById(Long id);

    TaskDTO createTask(TaskDTO taskDTO);

    TaskDTO updateTask(Long id, TaskDTO taskDTO);

    void deleteTask(Long id);

    List<TaskDTO> getTasksByStatus(Task.Status status);

    List<TaskDTO> getTasksByPriority(Task.Priority priority);

    List<TaskDTO> getOverdueTasks();

    List<TaskDTO> searchTasks(String keyword);

    TaskDTO completeTask(Long id);

    TaskStatsDTO getTaskStats();
}
