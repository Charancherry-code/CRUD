import React from 'react'
import PropTypes from 'prop-types'
import { Filter } from 'lucide-react'

const TaskFilter = React.memo(function TaskFilter({ filter, setFilter }) {
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
  ]

  return (
    <div className="relative">
      <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
      <label htmlFor="task-filter" className="sr-only">Filter tasks by status</label>
      <select
        id="task-filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white cursor-pointer"
      >
        {filters.map(f => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>
    </div>
  )
})

TaskFilter.propTypes = {
  filter: PropTypes.oneOf(['all', 'pending', 'in-progress', 'completed']).isRequired,
  setFilter: PropTypes.func.isRequired
}

export default TaskFilter
