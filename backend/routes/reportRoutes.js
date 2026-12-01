import express from 'express'
import {
  createReport,
  deleteReport,
  getReport,
  getReports,
  updateReport,
} from '../controllers/reportController.js'

const router = express.Router()

router.post('/', createReport)
router.get('/', getReports)
router.get('/:id', getReport)
router.put('/:id', updateReport)
router.delete('/:id', deleteReport)

export default router
