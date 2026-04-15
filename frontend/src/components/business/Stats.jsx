import React from 'react';

/**
 * @typedef {Object} TaskStats
 * @property {number} totalTasks
 * @property {number} completedTasks
 * @property {number} pendingTasks
 * @property {number} inProgressTasks
 * @property {number} highPriorityTasks
 * @property {number} overdueTasks
 * @property {number} completionRate
 */

/**
 * @param {Object} props
 * @param {TaskStats} props.stats
 * @param {boolean} [props.loading=false]
 */
export const Stats = ({ stats, loading = false }) => {
  const statItems = [
    { label: 'Total Tasks', value: stats.totalTasks, color: 'text-indigo-600' },
    { label: 'Completed', value: stats.completedTasks, color: 'text-green-600' },
    { label: 'Pending', value: stats.pendingTasks, color: 'text-yellow-600' },
    { label: 'In Progress', value: stats.inProgressTasks, color: 'text-blue-600' },
    { label: 'High Priority', value: stats.highPriorityTasks, color: 'text-red-600' },
    {
      label: 'Completion Rate',
      value: `${Math.round(stats.completionRate)}%`,
      color: 'text-purple-600',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow p-4 animate-pulse"
          >
            <div className="h-8 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {statItems.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-lg shadow p-4 text-center transition-all duration-200 hover:shadow-md"
        >
          <h3 className={`text-2xl font-bold ${item.color} mb-1`}>
            {item.value}
          </h3>
          <p className="text-sm text-gray-600 font-medium">{item.label}</p>
        </div>
      ))}
    </div>
  );
};
