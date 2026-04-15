import React, { useState, useMemo, useCallback } from 'react';
import { useTasks } from './hooks/useTasks';
import { useTaskStats } from './hooks/useTaskStats';
import { TaskCard, TaskForm, Stats, TaskFilters } from './components/business';
import { Button } from './components/ui';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    clearError,
  } = useTasks();

  const { stats, loading: statsLoading, refreshStats } = useTaskStats();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description &&
          task.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus =
        filterStatus === 'all' || task.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchTerm, filterStatus]);

  const handleEdit = useCallback((task) => {
    setEditingTask(task);
    setShowForm(true);
  }, []);

  const handleFormClose = useCallback(() => {
    setShowForm(false);
    setEditingTask(null);
  }, []);

  const handleFormSubmit = useCallback(
    async (taskData) => {
      let result;
      if (editingTask) {
        result = await updateTask(editingTask.id, taskData);
      } else {
        result = await createTask(taskData);
      }
      if (result.success) {
        refreshStats();
      }
      return result;
    },
    [editingTask, createTask, updateTask, refreshStats]
  );

  const handleDelete = useCallback(
    async (id) => {
      const result = await deleteTask(id);
      if (result.success) {
        refreshStats();
      }
    },
    [deleteTask, refreshStats]
  );

  const handleComplete = useCallback(
    async (id) => {
      const result = await completeTask(id);
      if (result.success) {
        refreshStats();
      }
    },
    [completeTask, refreshStats]
  );

  const handleRefresh = useCallback(() => {
    fetchTasks();
    refreshStats();
  }, [fetchTasks, refreshStats]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-2">Task Manager</h1>
          <p className="text-indigo-100">Manage your tasks efficiently</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex justify-between items-center">
            <span>{error}</span>
            <button
              onClick={clearError}
              className="text-red-500 hover:text-red-700 font-bold"
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        <Stats stats={stats} loading={statsLoading} />

        <TaskFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterStatus={filterStatus}
          onStatusChange={setFilterStatus}
          onAddClick={() => setShowForm(true)}
          onRefresh={handleRefresh}
        />

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600">Loading tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No tasks found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or create a new task.
            </p>
            <div className="mt-6">
              <Button variant="primary" onClick={() => setShowForm(true)}>
                Create New Task
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onComplete={handleComplete}
              />
            ))}
          </div>
        )}
      </main>

      <TaskForm
        isOpen={showForm}
        onClose={handleFormClose}
        task={editingTask}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}

export default App;
