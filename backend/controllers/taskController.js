import Task from '../models/Task.js'

export const createTask = async (req, res) => {
  const task = await Task.create(req.body)
  res.status(201).json(task)
}

export const getTasks = async (req, res) => {
  const tasks = await Task.find()
  res.json(tasks)
}

export const getTask = async (req, res) => {
  const task = await Task.findById(req.params.id)

  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }

  res.json(task)
}

export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }

  res.json(task)
}

export const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id)

  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }

  res.json({ message: 'Task deleted' })
}
