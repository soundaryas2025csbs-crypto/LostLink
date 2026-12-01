import mongoose from 'mongoose'
import Report from '../models/Report.js'

const reportFields = [
  'itemName',
  'description',
  'location',
  'date',
  'type',
  'contact',
]

const sanitizeText = (value) =>
  value.replace(/<[^>]*>/g, '').replace(/[\u0000-\u001F\u007F]/g, '').trim()

const sanitizeReport = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    const error = new Error('Request body must be an object')
    error.statusCode = 400
    throw error
  }

  const report = {}
  for (const field of reportFields) {
    if (typeof body[field] !== 'string') {
      const error = new Error(`${field} must be a string`)
      error.statusCode = 400
      throw error
    }

    report[field] = sanitizeText(body[field])
  }

  const date = new Date(`${report.date}T00:00:00.000Z`)
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== report.date
  ) {
    const error = new Error('date must be a valid YYYY-MM-DD date')
    error.statusCode = 400
    throw error
  }

  return report
}

const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid report ID')
    error.statusCode = 400
    throw error
  }
}

export const createReport = async (req, res) => {
  const report = await Report.create(sanitizeReport(req.body))
  res.status(201).json(report)
}

export const getReports = async (req, res) => {
  const reports = await Report.find().sort({ createdAt: -1 })
  res.json(reports)
}

export const getReport = async (req, res) => {
  validateId(req.params.id)
  const report = await Report.findById(req.params.id)

  if (!report) {
    return res.status(404).json({ error: 'Report not found' })
  }

  res.json(report)
}

export const updateReport = async (req, res) => {
  validateId(req.params.id)
  const report = await Report.findByIdAndUpdate(
    req.params.id,
    sanitizeReport(req.body),
    { new: true, runValidators: true, strict: 'throw' },
  )

  if (!report) {
    return res.status(404).json({ error: 'Report not found' })
  }

  res.json(report)
}

export const deleteReport = async (req, res) => {
  validateId(req.params.id)
  const report = await Report.findByIdAndDelete(req.params.id)

  if (!report) {
    return res.status(404).json({ error: 'Report not found' })
  }

  res.json({ message: 'Report deleted' })
}
