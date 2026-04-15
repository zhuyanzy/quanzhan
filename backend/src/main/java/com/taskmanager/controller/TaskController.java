package com.taskmanager.controller;

import com.taskmanager.common.Result;
import com.taskmanager.dto.TaskDTO;
import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.service.TaskService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {

    private static final Logger logger = LoggerFactory.getLogger(TaskController.class);

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public ResponseEntity<Result<List<TaskDTO>>> getAllTasks() {
        logger.debug("GET /api/tasks - Fetching all tasks");
        List<TaskDTO> tasks = taskService.getAllTasks();
        return Result.success(tasks).toResponseEntity();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Result<TaskDTO>> getTaskById(@PathVariable Long id) {
        logger.debug("GET /api/tasks/{} - Fetching task by id", id);
        TaskDTO task = taskService.getTaskById(id);
        return Result.success(task).toResponseEntity();
    }

    @PostMapping
    public ResponseEntity<Result<TaskDTO>> createTask(@Valid @RequestBody TaskDTO taskDTO) {
        logger.debug("POST /api/tasks - Creating new task");
        TaskDTO createdTask = taskService.createTask(taskDTO);
        return Result.created(createdTask).toResponseEntity();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Result<TaskDTO>> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskDTO taskDTO) {
        logger.debug("PUT /api/tasks/{} - Updating task", id);
        TaskDTO updatedTask = taskService.updateTask(id, taskDTO);
        return Result.success(updatedTask).toResponseEntity();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {
        logger.debug("DELETE /api/tasks/{} - Deleting task", id);
        taskService.deleteTask(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).body(Result.noContent());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<Result<List<TaskDTO>>> getTasksByStatus(@PathVariable Task.Status status) {
        logger.debug("GET /api/tasks/status/{} - Fetching tasks by status", status);
        List<TaskDTO> tasks = taskService.getTasksByStatus(status);
        return Result.success(tasks).toResponseEntity();
    }

    @GetMapping("/priority/{priority}")
    public ResponseEntity<Result<List<TaskDTO>>> getTasksByPriority(@PathVariable Task.Priority priority) {
        logger.debug("GET /api/tasks/priority/{} - Fetching tasks by priority", priority);
        List<TaskDTO> tasks = taskService.getTasksByPriority(priority);
        return Result.success(tasks).toResponseEntity();
    }

    @GetMapping("/overdue")
    public ResponseEntity<Result<List<TaskDTO>>> getOverdueTasks() {
        logger.debug("GET /api/tasks/overdue - Fetching overdue tasks");
        List<TaskDTO> tasks = taskService.getOverdueTasks();
        return Result.success(tasks).toResponseEntity();
    }

    @GetMapping("/search")
    public ResponseEntity<Result<List<TaskDTO>>> searchTasks(@RequestParam String keyword) {
        logger.debug("GET /api/tasks/search - Searching tasks with keyword: {}", keyword);
        List<TaskDTO> tasks = taskService.searchTasks(keyword);
        return Result.success(tasks).toResponseEntity();
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<Result<TaskDTO>> completeTask(@PathVariable Long id) {
        logger.debug("PATCH /api/tasks/{}/complete - Completing task", id);
        TaskDTO completedTask = taskService.completeTask(id);
        return Result.success(completedTask).toResponseEntity();
    }

    @GetMapping("/stats")
    public ResponseEntity<Result<TaskStatsDTO>> getTaskStats() {
        logger.debug("GET /api/tasks/stats - Fetching task statistics");
        TaskStatsDTO stats = taskService.getTaskStats();
        return Result.success(stats).toResponseEntity();
    }
}
