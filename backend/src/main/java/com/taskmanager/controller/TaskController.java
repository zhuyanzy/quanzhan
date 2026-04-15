package com.taskmanager.controller;

import com.taskmanager.common.Result;
import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.service.TaskService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "${cors.allowed.origins:http://localhost:5173}")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @GetMapping
    public ResponseEntity<Result<List<Task>>> getAllTasks() {
        List<Task> tasks = taskService.getAllTasks();
        return ResponseEntity.ok(Result.success(tasks));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Result<Task>> getTaskById(@PathVariable Long id) {
        return taskService.getTaskById(id)
                .map(task -> ResponseEntity.ok(Result.success(task)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Result.notFound("Task not found with id: " + id)));
    }

    @PostMapping
    public ResponseEntity<Result<Task>> createTask(@Valid @RequestBody Task task) {
        Task createdTask = taskService.createTask(task);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Result.success("Task created successfully", createdTask));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Result<Task>> updateTask(@PathVariable Long id, @Valid @RequestBody Task task) {
        Task updatedTask = taskService.updateTask(id, task);
        return ResponseEntity.ok(Result.success("Task updated successfully", updatedTask));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Result<Void>> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok(Result.success("Task deleted successfully", null));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<Result<List<Task>>> getTasksByStatus(@PathVariable Task.Status status) {
        List<Task> tasks = taskService.getTasksByStatus(status);
        return ResponseEntity.ok(Result.success(tasks));
    }

    @GetMapping("/priority/{priority}")
    public ResponseEntity<Result<List<Task>>> getTasksByPriority(@PathVariable Task.Priority priority) {
        List<Task> tasks = taskService.getTasksByPriority(priority);
        return ResponseEntity.ok(Result.success(tasks));
    }

    @GetMapping("/overdue")
    public ResponseEntity<Result<List<Task>>> getOverdueTasks() {
        List<Task> tasks = taskService.getOverdueTasks();
        return ResponseEntity.ok(Result.success(tasks));
    }

    @GetMapping("/search")
    public ResponseEntity<Result<List<Task>>> searchTasks(@RequestParam String keyword) {
        List<Task> tasks = taskService.searchTasks(keyword);
        return ResponseEntity.ok(Result.success(tasks));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<Result<Task>> completeTask(@PathVariable Long id) {
        Task task = taskService.completeTask(id);
        return ResponseEntity.ok(Result.success("Task marked as completed", task));
    }

    @GetMapping("/due-today")
    public ResponseEntity<Result<List<Task>>> getTasksDueToday() {
        List<Task> tasks = taskService.getTasksDueToday();
        return ResponseEntity.ok(Result.success(tasks));
    }

    @GetMapping("/stats")
    public ResponseEntity<Result<TaskStatsDTO>> getTaskStats() {
        TaskStatsDTO stats = taskService.getTaskStats();
        return ResponseEntity.ok(Result.success(stats));
    }
}
