import ReportList from '../components/ReportList'

const FoundItems = () => {
  return (
    <div>

      <h2 className="page-title">Found Items</h2>

      <p className="page-description">
        Browse items recently found by other users.
      </p>

      <ReportList type="Found" />
    </div>
  )
}

export default FoundItems