import { useEffect, useState } from 'react'
import { getReports } from '../lib/reports'
import ItemCard from './ItemCard'

const ReportList = ({ type, editable = false, onEdit, onDelete }) => {
  const [reports, setReports] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getReports()
      .then((data) => {
        if (active) setReports(data)
      })
      .catch(() => {
        if (active) setError('Could not load reports. Check that the API is running.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const visibleReports = reports.filter(
    (report) => !type || report.type === type,
  )

  const deleteReport = async (id) => {
    try {
      const deleted = await onDelete(id)
      if (deleted !== false) {
        setReports((current) => current.filter((report) => report._id !== id))
      }
    } catch (requestError) {
      setError(requestError.message || 'Could not delete the report.')
    }
  }

  if (loading) return <p role="status">Loading reports...</p>
  if (error) return <p className="api-error" role="alert">{error}</p>
  if (!visibleReports.length) return <p>No reports to show yet.</p>

  return (
    <div className="item-grid">
      {visibleReports.map((report) => (
        <ItemCard
          key={report._id}
          report={report}
          editable={editable}
          onEdit={onEdit}
          onDelete={deleteReport}
        />
      ))}
    </div>
  )
}

export default ReportList
