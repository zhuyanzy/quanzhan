import React from 'react';
import { Button, Input, Select } from '../ui';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
];

/**
 * @param {Object} props
 * @param {string} props.searchTerm
 * @param {(value: string) => void} props.onSearchChange
 * @param {string} props.filterStatus
 * @param {(value: string) => void} props.onStatusChange
 * @param {() => void} props.onAddClick
 * @param {() => void} props.onRefresh
 */
export const TaskFilters = ({
  searchTerm,
  onSearchChange,
  filterStatus,
  onStatusChange,
  onAddClick,
  onRefresh,
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6 items-end">
      <div className="flex-1 min-w-[250px]">
        <Input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="w-48">
        <Select
          value={filterStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          options={statusOptions}
        />
      </div>

      <Button variant="primary" onClick={onAddClick}>
        <svg
          className="w-5 h-5 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        Add Task
      </Button>

      <Button variant="secondary" onClick={onRefresh}>
        <svg
          className="w-5 h-5 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Refresh
      </Button>
    </div>
  );
};
