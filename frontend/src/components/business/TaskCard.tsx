import React from 'react';
import { Task, TaskPriority, TaskStatus } from '../../types/task';
import { Button, Badge } from '../ui';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onComplete: (id: number) => void;
}

const priorityConfig: Record<TaskPriority, { label: string; variant: 'default' | 'warning' | 'danger' }> = {
  LOW: { label: 'Low', variant: 'default' },
  MEDIUM: { label: 'Medium', variant: 'warning' },
  HIGH: { label: 'High', variant: 'danger' },
};

const statusConfig: Record<TaskStatus, { label: string; variant: 'default' | 'info' | 'success' }> = {
  PENDING: { label: 'Pending', variant: 'default' },
  IN_PROGRESS: { label: 'In Progress', variant: 'info' },
  COMPLETED: { label: 'Completed', variant: 'success' },
};

const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'No due date';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onComplete,
}) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const handleComplete = () => {
    if (task.status !== 'COMPLETED') {
      onComplete(task.id);
    }
  };

  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{task.title}</h3>
          <Badge variant={priority.variant}>{priority.label}</Badge>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>
      )}

      <div className="flex flex-col gap-1 text-xs text-gray-500 mb-4">
        <span>Due: {formatDate(task.dueDate)}</span>
        <span>Created: {formatDate(task.createdAt)}</span>
      </div>

      <div className="flex gap-2">
        {task.status !== 'COMPLETED' && (
          <Button variant="primary" size="sm" onClick={handleComplete}>
            Mark Complete
          </Button>
        )}
        <Button variant="secondary" size="sm" onClick={() => onEdit(task)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
};
