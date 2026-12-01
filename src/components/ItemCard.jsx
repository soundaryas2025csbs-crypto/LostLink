const ItemCard = ({ report, editable = false, onEdit, onDelete }) => {
  const formattedDate = new Date(`${report.date}T00:00:00`).toLocaleDateString(
    undefined,
    { day: 'numeric', month: 'long', year: 'numeric' },
  )

  return (
    <div className="item-card">
      <h3>{report.itemName}</h3>
      <p>Location: {report.location}</p>
      <p>Date: {formattedDate}</p>
      <p>{report.description}</p>
      <span className={`status ${report.type === 'Lost' ? 'status-lost' : 'status-found'}`}>
        {report.type}
      </span>
      {editable && (
        <div className="report-actions">
          <button type="button" onClick={() => onEdit(report._id)}>Edit</button>
          <button type="button" onClick={() => onDelete(report._id)}>Delete</button>
        </div>
      )}
    </div>
  )
}

export default ItemCard