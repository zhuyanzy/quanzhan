import React from 'react';
import { Task } from '../../types/task';
import { TaskStatus } from '../../types/task';

interface StatsProps {
  tasks: Task[];
}

interface StatsData {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
  completionRate: number;
}

const calculateStats = (tasks: Task[]): StatsData => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === 'COMPLETED').length;
  const pendingTasks = tasks.filter((task) => task.status === 'PENDING').length;
  const inProgressTasks = tasks.filter((task) => task.status === 'IN_PROGRESS').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    inProgressTasks,
    completionRate,
  };
};

export const Stats: React.FC<StatsProps> = ({ tasks }) => {
  const stats = calculateStats(tasks);

  const statCards = [
    { label: 'Total Tasks', value: stats.totalTasks, color: 'text-primary-500' },
    { label: 'Completed', value: stats.completedTasks, color: 'text-green-500' },
    { label: 'Pending', value: stats.pendingTasks, color: 'text-yellow-500' },
    { label: 'In Progress', value: stats.inProgressTasks, color: 'text-blue-500' },
    { label: 'Completion Rate', value: `${stats.completionRate}%`, color: 'text-purple-500' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      {statCards.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl shadow-md p-4 text-center"
        >
          <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.value}</h3>
          <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};
