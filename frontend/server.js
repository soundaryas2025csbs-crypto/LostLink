import express from 'express'
import process from 'node:process'

const app = express()
const port = process.env.PORT || 3000
const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'

app.use((req, res, next) => {
  const origin = req.get('origin')

  if (origin && origin !== frontendOrigin) {
    return res.status(403).json({ error: 'Origin not allowed' })
  }

  res.setHeader('Access-Control-Allow-Origin', frontendOrigin)
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }

  next()
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(port, () => {
  console.log(`API server listening on port ${port}`)
})
