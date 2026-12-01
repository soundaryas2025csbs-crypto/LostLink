import { useEffect, useState } from 'react'
import StatsCard from '../components/StatsCard'
import ReportList from '../components/ReportList'
import { getReports } from '../lib/reports'

const Dashboard = () => {
  const [reports, setReports] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    getReports()
      .then(setReports)
      .catch(() => setError('Could not load dashboard reports. Check that the API is running.'))
  }, [])

  return (
    <div>

      <h2 className="page-title">Dashboard Overview</h2>

      <p className="page-description">
        Welcome to LostLink! Manage your lost and found items here.
      </p>

      <div className="stats-grid">

        <StatsCard title="Lost Items" count={reports.filter((report) => report.type === 'Lost').length} />
        <StatsCard title="Found Items" count={reports.filter((report) => report.type === 'Found').length} />
        <StatsCard title="Total Reports" count={reports.length} />
        <StatsCard title="Recent Reports" count={reports.slice(0, 5).length} />

      </div>

      <h3 className="section-heading">Recent Reports</h3>

      {error && <p className="api-error" role="alert">{error}</p>}
      {!error && <ReportList />}
    </div>
  )
}

export default Dashboard