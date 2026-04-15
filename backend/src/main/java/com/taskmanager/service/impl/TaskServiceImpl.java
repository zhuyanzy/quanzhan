package com.taskmanager.service.impl;

import com.taskmanager.dto.TaskDTO;
import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.service.TaskService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class TaskServiceImpl implements TaskService {

    private static final Logger logger = LoggerFactory.getLogger(TaskServiceImpl.class);

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public List<TaskDTO> getAllTasks() {
        logger.debug("Fetching all tasks");
        return taskRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TaskDTO getTaskById(Long id) {
        logger.debug("Fetching task by id: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        return convertToDTO(task);
    }

    @Override
    @Transactional
    public TaskDTO createTask(TaskDTO taskDTO) {
        logger.debug("Creating new task with title: {}", taskDTO.getTitle());
        
        validateTaskDTO(taskDTO);
        
        Task task = convertToEntity(taskDTO);
        
        if (task.getPriority() == null) {
            task.setPriority(Task.Priority.MEDIUM);
        }
        if (task.getStatus() == null) {
            task.setStatus(Task.Status.PENDING);
        }
        
        Task savedTask = taskRepository.save(task);
        logger.info("Task created successfully with id: {}", savedTask.getId());
        return convertToDTO(savedTask);
    }

    @Override
    @Transactional
    public TaskDTO updateTask(Long id, TaskDTO taskDTO) {
        logger.debug("Updating task with id: {}", id);
        
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        
        validateTaskDTO(taskDTO);
        
        existingTask.setTitle(taskDTO.getTitle());
        existingTask.setDescription(taskDTO.getDescription());
        existingTask.setPriority(taskDTO.getPriority());
        existingTask.setStatus(taskDTO.getStatus());
        existingTask.setDueDate(taskDTO.getDueDate());
        
        Task updatedTask = taskRepository.save(existingTask);
        logger.info("Task updated successfully with id: {}", updatedTask.getId());
        return convertToDTO(updatedTask);
    }

    @Override
    @Transactional
    public void deleteTask(Long id) {
        logger.debug("Deleting task with id: {}", id);
        
        if (!taskRepository.existsById(id)) {
            throw new ResourceNotFoundException("Task", "id", id);
        }
        
        taskRepository.deleteById(id);
        logger.info("Task deleted successfully with id: {}", id);
    }

    @Override
    public List<TaskDTO> getTasksByStatus(Task.Status status) {
        logger.debug("Fetching tasks by status: {}", status);
        return taskRepository.findByStatus(status).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<TaskDTO> getTasksByPriority(Task.Priority priority) {
        logger.debug("Fetching tasks by priority: {}", priority);
        return taskRepository.findByPriority(priority).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<TaskDTO> getOverdueTasks() {
        logger.debug("Fetching overdue tasks");
        return taskRepository.findOverdueTasks(LocalDateTime.now()).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<TaskDTO> searchTasks(String keyword) {
        logger.debug("Searching tasks with keyword: {}", keyword);
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllTasks();
        }
        return taskRepository.searchTasks(keyword.trim()).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public TaskDTO completeTask(Long id) {
        logger.debug("Completing task with id: {}", id);
        
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        
        task.setStatus(Task.Status.COMPLETED);
        Task completedTask = taskRepository.save(task);
        logger.info("Task completed successfully with id: {}", completedTask.getId());
        return convertToDTO(completedTask);
    }

    @Override
    public TaskStatsDTO getTaskStats() {
        logger.debug("Calculating task statistics");
        
        List<Task> allTasks = taskRepository.findAll();
        LocalDateTime now = LocalDateTime.now();
        
        long totalTasks = allTasks.size();
        long completedTasks = allTasks.stream()
                .filter(t -> t.getStatus() == Task.Status.COMPLETED)
                .count();
        long pendingTasks = allTasks.stream()
                .filter(t -> t.getStatus() == Task.Status.PENDING)
                .count();
        long inProgressTasks = allTasks.stream()
                .filter(t -> t.getStatus() == Task.Status.IN_PROGRESS)
                .count();
        long highPriorityTasks = allTasks.stream()
                .filter(t -> t.getPriority() == Task.Priority.HIGH)
                .count();
        long overdueTasks = allTasks.stream()
                .filter(t -> t.getDueDate() != null 
                        && t.getDueDate().isBefore(now) 
                        && t.getStatus() != Task.Status.COMPLETED)
                .count();
        
        TaskStatsDTO stats = new TaskStatsDTO(
                totalTasks, completedTasks, pendingTasks, 
                inProgressTasks, highPriorityTasks, overdueTasks
        );
        
        logger.debug("Task statistics calculated: total={}, completed={}", totalTasks, completedTasks);
        return stats;
    }

    private void validateTaskDTO(TaskDTO taskDTO) {
        if (taskDTO.getTitle() == null || taskDTO.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Task title cannot be empty");
        }
        if (taskDTO.getTitle().length() > 200) {
            throw new IllegalArgumentException("Task title cannot exceed 200 characters");
        }
        if (taskDTO.getDescription() != null && taskDTO.getDescription().length() > 2000) {
            throw new IllegalArgumentException("Task description cannot exceed 2000 characters");
        }
    }

    private TaskDTO convertToDTO(Task task) {
        TaskDTO dto = new TaskDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setPriority(task.getPriority());
        dto.setStatus(task.getStatus());
        dto.setDueDate(task.getDueDate());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUpdatedAt(task.getUpdatedAt());
        return dto;
    }

    private Task convertToEntity(TaskDTO dto) {
        Task task = new Task();
        task.setId(dto.getId());
        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setPriority(dto.getPriority());
        task.setStatus(dto.getStatus());
        task.setDueDate(dto.getDueDate());
        return task;
    }
}
