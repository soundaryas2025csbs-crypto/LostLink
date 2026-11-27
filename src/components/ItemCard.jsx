import React from 'react'

const ItemCard = ({ name, location, date, status }) => {
  return (
    <div className="item-card">

      <h3>{name}</h3>

      <p>📍 Location: {location}</p>

      <p>📅 Date: {date}</p>

      <span className={`status ${status === 'Lost' ? 'status-lost' : 'status-found'}`}>
        {status}
      </span>

    </div>
  )
}

export default ItemCard