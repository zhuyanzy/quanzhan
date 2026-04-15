import React from 'react'
import { Card, CardBody } from './ui/Card'
import { useTaskStats } from '../hooks/useTaskStats'

const statItems = [
  { label: 'Total Tasks', key: 'totalTasks', color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Completed', key: 'completedTasks', color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Pending', key: 'pendingTasks', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { label: 'In Progress', key: 'inProgressTasks', color: 'text-blue-600', bg: 'bg-blue-50' },
]

export const Stats = ({ tasks }) => {
  const stats = useTaskStats(tasks)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {statItems.map(({ label, key, color, bg }) => (
        <Card key={key} className={`${bg} border-none`}>
          <CardBody className="text-center">
            <p className={`text-3xl font-bold ${color}`}>
              {stats[key]}
            </p>
            <p className="text-sm text-gray-600 mt-1">{label}</p>
          </CardBody>
        </Card>
      ))}
      <Card className="col-span-2 md:col-span-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-none">
        <CardBody className="text-center">
          <p className="text-2xl font-bold">
            {stats.completionRate}%
          </p>
          <p className="text-sm opacity-90">Completion Rate</p>
          <div className="w-full bg-white bg-opacity-30 rounded-full h-2 mt-3">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-500"
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>
        </CardBody>
      </Card>
    </div>
  )
}

export default Stats
