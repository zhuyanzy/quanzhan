package com.taskmanager.service.impl;

import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    @Override
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @Override
    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    @Override
    public Task createTask(Task task) {
        if (task.getTitle() == null || task.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Task title cannot be empty");
        }

        if (task.getPriority() == null) {
            task.setPriority(Task.Priority.MEDIUM);
        }

        if (task.getStatus() == null) {
            task.setStatus(Task.Status.PENDING);
        }

        return taskRepository.save(task);
    }

    @Override
    public Task updateTask(Long id, Task taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));

        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setPriority(taskDetails.getPriority());
        task.setStatus(taskDetails.getStatus());
        task.setDueDate(taskDetails.getDueDate());

        return taskRepository.save(task);
    }

    @Override
    public boolean deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new ResourceNotFoundException("Task", id);
        }
        taskRepository.deleteById(id);
        return true;
    }

    @Override
    public List<Task> getTasksByStatus(Task.Status status) {
        return taskRepository.findByStatus(status);
    }

    @Override
    public List<Task> getTasksByPriority(Task.Priority priority) {
        return taskRepository.findByPriority(priority);
    }

    @Override
    public List<Task> getOverdueTasks() {
        return taskRepository.findOverdueTasks(LocalDateTime.now());
    }

    @Override
    public List<Task> searchTasks(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllTasks();
        }
        return taskRepository.searchTasks(keyword);
    }

    @Override
    public Task completeTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));

        task.setStatus(Task.Status.COMPLETED);
        return taskRepository.save(task);
    }

    @Override
    public List<Task> getTasksDueToday() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay = LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);

        return taskRepository.findAll().stream()
                .filter(task -> task.getDueDate() != null &&
                        task.getDueDate().isAfter(startOfDay) &&
                        task.getDueDate().isBefore(endOfDay))
                .collect(Collectors.toList());
    }

    @Override
    public TaskStatsDTO getTaskStats() {
        List<Task> allTasks = getAllTasks();
        long totalTasks = allTasks.size();
        long completedTasks = allTasks.stream()
                .filter(task -> task.getStatus() == Task.Status.COMPLETED)
                .count();
        long pendingTasks = allTasks.stream()
                .filter(task -> task.getStatus() == Task.Status.PENDING)
                .count();
        long inProgressTasks = allTasks.stream()
                .filter(task -> task.getStatus() == Task.Status.IN_PROGRESS)
                .count();
        double completionRate = totalTasks > 0 ? (double) completedTasks / totalTasks * 100 : 0;

        return new TaskStatsDTO(totalTasks, completedTasks, pendingTasks, inProgressTasks, completionRate);
    }
}
