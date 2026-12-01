import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReportList from '../components/ReportList'
import { deleteReport } from '../lib/reports'

const MyReports = () => {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this report?')) return false
    try {
      await deleteReport(id)
      setError('')
      return true
    } catch (requestError) {
      const message = requestError.response?.data?.error || 'Could not delete the report.'
      setError(message)
      throw new Error(message, { cause: requestError })
    }
  }

  return (
    <div>

      <h2 className="page-title">My Reports</h2>

      <p className="page-description">
        View and manage your reported items.
      </p>

      {error && <p className="api-error" role="alert">{error}</p>}
      <ReportList
        editable
        onEdit={(id) => navigate(`/report-item?id=${encodeURIComponent(id)}`)}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default MyReports