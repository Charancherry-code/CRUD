import React from 'react'
import PropTypes from 'prop-types'
import TaskCard from './TaskCard'

const TaskList = React.memo(function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return null
  }

  return (
    <section className="space-y-4" aria-label="Task list">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'}
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
})

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      status: PropTypes.oneOf(['pending', 'in-progress', 'completed']).isRequired
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
}

export default TaskList
