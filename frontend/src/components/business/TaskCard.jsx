import React from 'react';
import { Button } from '../ui';

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {'LOW' | 'MEDIUM' | 'HIGH'} priority
 * @property {'PENDING' | 'IN_PROGRESS' | 'COMPLETED'} status
 * @property {string} [dueDate]
 * @property {string} createdAt
 */

const priorityConfig = {
  HIGH: { bg: 'bg-red-100', text: 'text-red-800', label: 'High' },
  MEDIUM: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Medium' },
  LOW: { bg: 'bg-green-100', text: 'text-green-800', label: 'Low' },
};

const statusConfig = {
  PENDING: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Pending' },
  IN_PROGRESS: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'In Progress' },
  COMPLETED: { bg: 'bg-green-100', text: 'text-green-800', label: 'Completed' },
};

/**
 * @param {Object} props
 * @param {Task} props.task
 * @param {(task: Task) => void} props.onEdit
 * @param {(id: number) => void} props.onDelete
 * @param {(id: number) => void} props.onComplete
 */
export const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {
  const formatDate = (dateString) => {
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

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const priority = priorityConfig[task.priority] || priorityConfig.MEDIUM;
  const status = statusConfig[task.status] || statusConfig.PENDING;
  const isCompleted = task.status === 'COMPLETED';

  return (
    <div className="bg-white rounded-lg shadow-md p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold text-gray-900 mb-2 ${
              isCompleted ? 'line-through text-gray-500' : ''
            }`}
          >
            {task.title}
          </h3>
          <span
            className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${priority.bg} ${priority.text}`}
          >
            {priority.label}
          </span>
        </div>
        <span
          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ml-2 ${status.bg} ${status.text}`}
        >
          {status.label}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
        <span>Due: {formatDate(task.dueDate)}</span>
        <span>Created: {formatDate(task.createdAt)}</span>
      </div>

      <div className="flex gap-2">
        {!isCompleted && (
          <Button
            variant="success"
            size="small"
            onClick={() => onComplete(task.id)}
          >
            Complete
          </Button>
        )}
        <Button variant="secondary" size="small" onClick={() => onEdit(task)}>
          Edit
        </Button>
        <Button variant="danger" size="small" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
};
