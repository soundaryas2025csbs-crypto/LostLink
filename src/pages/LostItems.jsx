import ReportList from '../components/ReportList'

const LostItems = () => {
  return (
    <div>

      <h2 className="page-title">Lost Items</h2>

      <p className="page-description">
        Browse items reported as lost by users.
      </p>

      <ReportList type="Lost" />
    </div>
  )
}

export default LostItems