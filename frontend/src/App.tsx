import React, { useState } from 'react';
import { Task, TaskCreateRequest, TaskUpdateRequest } from './types/task';
import { useTasks, useTaskFilter } from './hooks';
import { Stats, TaskList, TaskForm } from './components/business';
import { Button, Input, Select } from './components/ui';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
];

function App() {
  const {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
  } = useTasks();

  const { searchTerm, setSearchTerm, filterStatus, setFilterStatus, filteredTasks } =
    useTaskFilter(tasks);

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleFormSubmit = async (data: TaskCreateRequest | TaskUpdateRequest) => {
    let success: boolean;
    if (editingTask) {
      success = await updateTask(editingTask.id, data as TaskUpdateRequest);
    } else {
      success = await createTask(data as TaskCreateRequest);
    }

    if (success) {
      setShowForm(false);
      setEditingTask(null);
    }
    return success;
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <h2 className="text-xl text-gray-600">Loading tasks...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-primary-500 to-purple-600 text-white py-8 mb-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Task Manager</h1>
          <p className="text-white/90">Manage your tasks efficiently</p>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => window.location.reload()}
              className="text-red-700 hover:text-red-900"
            >
              ×
            </button>
          </div>
        )}

        <Stats tasks={tasks} />

        <div className="flex flex-wrap gap-4 mb-6">
          <Button onClick={() => setShowForm(true)}>Add New Task</Button>

          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="w-48">
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              options={statusOptions}
            />
          </div>

          <Button variant="secondary" onClick={fetchTasks}>
            Refresh
          </Button>
        </div>

        <TaskList
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={deleteTask}
          onComplete={completeTask}
        />

        <TaskForm
          task={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          isOpen={showForm}
        />
      </main>
    </div>
  );
}

export default App;
