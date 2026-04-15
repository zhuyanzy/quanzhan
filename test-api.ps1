# Task Management System API Test Script
Write-Host "=== Task Management System API Test ===" -ForegroundColor Green

# Test 1: Get all tasks
Write-Host "`n[Test 1] Get all tasks..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks" -Method GET
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Tasks count: $($response.data.Count)" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 2: Get task statistics
Write-Host "`n[Test 2] Get task statistics..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/stats" -Method GET
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Total: $($response.data.totalTasks), Completed: $($response.data.completedTasks)" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 3: Create a new task
Write-Host "`n[Test 3] Create a new task..." -ForegroundColor Cyan
$taskData = @{
    title = "API Test Task"
    description = "Created via API test script"
    priority = "HIGH"
    status = "PENDING"
} | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks" -Method POST -Body $taskData -ContentType "application/json"
    $newTaskId = $response.data.id
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Created task ID: $newTaskId" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 4: Get task by ID
Write-Host "`n[Test 4] Get task by ID ($newTaskId)..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/$newTaskId" -Method GET
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Task title: $($response.data.title)" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 5: Update task
Write-Host "`n[Test 5] Update task..." -ForegroundColor Cyan
$updateData = @{
    title = "Updated API Test Task"
    description = "Updated via API test script"
    priority = "MEDIUM"
    status = "IN_PROGRESS"
} | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/$newTaskId" -Method PUT -Body $updateData -ContentType "application/json"
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Updated title: $($response.data.title)" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 6: Complete task
Write-Host "`n[Test 6] Complete task..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/$newTaskId/complete" -Method PATCH
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Task status: $($response.data.status)" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 7: Search tasks
Write-Host "`n[Test 7] Search tasks..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/search?keyword=API" -Method GET
    Write-Host "✓ Status: $($response.code)" -ForegroundColor Green
    Write-Host "✓ Search results: $($response.data.Count)" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 8: Delete task
Write-Host "`n[Test 8] Delete task..." -ForegroundColor Cyan
try {
    Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/$newTaskId" -Method DELETE
    Write-Host "✓ Task deleted successfully" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}

# Test 9: Verify deletion (should return 404)
Write-Host "`n[Test 9] Verify deletion (expecting 404)..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks/$newTaskId" -Method GET
    Write-Host "✗ Task still exists!" -ForegroundColor Red
} catch {
    if ($_.Exception.Response.StatusCode -eq 404) {
        Write-Host "✓ Task not found (404) - deletion verified" -ForegroundColor Green
    } else {
        Write-Host "✗ Unexpected error: $_" -ForegroundColor Red
    }
}

# Test 10: Validation error (empty title)
Write-Host "`n[Test 10] Validation error test (empty title)..." -ForegroundColor Cyan
$invalidData = @{
    title = ""
    description = "Invalid task"
} | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/tasks" -Method POST -Body $invalidData -ContentType "application/json"
    Write-Host "✗ Should have failed validation!" -ForegroundColor Red
} catch {
    if ($_.Exception.Response.StatusCode -eq 400) {
        Write-Host "✓ Validation error returned (400)" -ForegroundColor Green
    } else {
        Write-Host "✗ Unexpected error: $_" -ForegroundColor Red
    }
}

Write-Host "`n=== All Tests Completed ===" -ForegroundColor Green
