import React from 'react'
import { Card, CardBody, CardFooter } from './ui/Card'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'

const formatDate = (dateString) => {
  if (!dateString) return 'No due date'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getPriorityVariant = (priority) => {
  switch (priority) {
    case 'HIGH': return 'danger'
    case 'MEDIUM': return 'warning'
    case 'LOW': return 'success'
    default: return 'gray'
  }
}

const getStatusVariant = (status) => {
  switch (status) {
    case 'COMPLETED': return 'success'
    case 'IN_PROGRESS': return 'info'
    case 'PENDING': return 'warning'
    default: return 'gray'
  }
}

export const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id)
    }
  }

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardBody className="flex-1">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-gray-900 text-lg line-clamp-2">{task.title}</h3>
        </div>
        
        <div className="flex gap-2 mb-3 flex-wrap">
          <Badge variant={getPriorityVariant(task.priority)}>
            {task.priority}
          </Badge>
          <Badge variant={getStatusVariant(task.status)}>
            {task.status.replace('_', ' ')}
          </Badge>
        </div>

        {task.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
        )}

        <div className="text-xs text-gray-500 space-y-1">
          <p>📅 Due: {formatDate(task.dueDate)}</p>
          <p>🕐 Created: {formatDate(task.createdAt)}</p>
        </div>
      </CardBody>

      <CardFooter className="flex gap-2">
        {task.status !== 'COMPLETED' && (
          <Button 
            variant="success" 
            size="sm"
            onClick={() => onComplete(task.id)}
            className="flex-1"
          >
            ✓ Complete
          </Button>
        )}
        
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => onEdit(task)}
          className="flex-1"
        >
          Edit
        </Button>
        
        <Button 
          variant="danger" 
          size="sm"
          onClick={handleDelete}
          className="flex-1"
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  )
}

export default TaskCard
