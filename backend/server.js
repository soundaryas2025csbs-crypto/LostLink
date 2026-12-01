import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import process from 'node:process'
import userRoutes from './routes/userRoutes.js'
import taskRoutes from './routes/taskRoutes.js'
import reportRoutes from './routes/reportRoutes.js'

const app = express()
const port = process.env.PORT || 3000
const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lostlink'

app.use(helmet())
app.use(express.json())

app.use((req, res, next) => {
  const origin = req.get('origin')

  if (origin && origin !== frontendOrigin) {
    return res.status(403).json({ error: 'Origin not allowed' })
  }

  res.setHeader('Access-Control-Allow-Origin', frontendOrigin)
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }

  next()
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/users', userRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/reports', reportRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.use((error, req, res, next) => {
  const statusCode =
    error.statusCode ||
    error.status ||
    (error.name === 'ValidationError' ||
    error.name === 'CastError' ||
    error.code === 11000
      ? 400
      : 500)

  res.status(statusCode).json({
    error: statusCode === 500 ? 'Something went wrong' : error.message,
  })
})

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port, () => {
      console.log(`API server listening on port ${port}`)
    })
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB:', error.message)
    process.exitCode = 1
  })
