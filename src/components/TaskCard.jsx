import React from 'react'
import PropTypes from 'prop-types'
import { Edit2, Trash2 } from 'lucide-react'

const TaskCard = React.memo(function TaskCard({ task, onEdit, onDelete }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'in-progress': 'bg-blue-100 text-blue-800 border-blue-300',
    completed: 'bg-green-100 text-green-800 border-green-300'
  }

  const statusLabels = {
    pending: 'Pending',
    'in-progress': 'In Progress',
    completed: 'Completed'
  }

  return (
    <article className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800 flex-1 pr-2">
          {task.title}
        </h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[task.status]}`}>
          {statusLabels[task.status]}
        </span>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">
        {task.description || 'No description provided'}
      </p>

      <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
        <button
          onClick={() => onEdit(task)}
          className="flex items-center gap-1 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
          aria-label={`Edit task: ${task.title}`}
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="flex items-center gap-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
          aria-label={`Delete task: ${task.title}`}
        >
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </article>
  )
})

TaskCard.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    status: PropTypes.oneOf(['pending', 'in-progress', 'completed']).isRequired
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
}

export default TaskCard
