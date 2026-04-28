import React, { useState, useEffect, useCallback, useMemo } from 'react'
import PropTypes from 'prop-types'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import TaskFilter from './components/TaskFilter'
import { Search, Plus } from 'lucide-react'

function App() {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('tasks')
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks))
      } else {
        // Initialize with some sample tasks
        const sampleTasks = [
          { id: crypto.randomUUID(), title: 'Complete React assignment', description: 'Build a task list CRUD app', status: 'pending' },
          { id: crypto.randomUUID(), title: 'Learn TailwindCSS', description: 'Practice utility-first CSS framework', status: 'completed' },
          { id: crypto.randomUUID(), title: 'Deploy to Vercel', description: 'Upload project to GitHub and deploy', status: 'pending' }
        ]
        setTasks(sampleTasks)
        localStorage.setItem('tasks', JSON.stringify(sampleTasks))
      }
    } catch (error) {
      console.error('Error loading tasks:', error)
      setTasks([])
    }
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch (error) {
      console.error('Error saving tasks:', error)
    }
  }, [tasks])

  const addTask = useCallback((task) => {
    const newTask = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setTasks(prevTasks => [...prevTasks, newTask])
    setShowForm(false)
  }, [])

  const updateTask = useCallback((updatedTask) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === updatedTask.id 
        ? { ...updatedTask, updatedAt: new Date().toISOString() }
        : task
    ))
    setEditingTask(null)
    setShowForm(false)
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
  }, [])

  const handleEdit = useCallback((task) => {
    setEditingTask(task)
    setShowForm(true)
  }, [])

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesFilter = filter === 'all' || task.status === filter
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesFilter && matchesSearch
    })
  }, [tasks, filter, searchTerm])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Task List Manager</h1>
          <p className="text-gray-600">Organize your tasks efficiently</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Filter */}
            <TaskFilter filter={filter} setFilter={setFilter} />

            {/* Add Task Button */}
            <button
              onClick={() => {
                setEditingTask(null)
                setShowForm(true)
              }}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Task
            </button>
          </div>
        </div>

        {/* Task Form Modal */}
        {showForm && (
          <TaskForm
            task={editingTask}
            onSave={editingTask ? updateTask : addTask}
            onCancel={() => {
              setShowForm(false)
              setEditingTask(null)
            }}
          />
        )}

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={deleteTask}
        />

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <p className="text-gray-500 text-lg">No tasks found. Add a new task to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

App.propTypes = {
  // No props currently, but PropTypes ready for future expansion
}

export default App
