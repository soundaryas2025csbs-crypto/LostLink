import React from 'react'
import ItemCard from '../components/ItemCard'

const LostItems = () => {
  return (
    <div>

      <h2 className="page-title">Lost Items</h2>

      <p className="page-description">
        Browse items reported as lost by users.
      </p>

      <div className="item-grid">

        <ItemCard
          name="Black Wallet"
          location="College Library"
          date="26 November 2026"
          status="Lost"
        />

        <ItemCard
          name="Smart Watch"
          location="College Ground"
          date="25 November 2026"
          status="Lost"
        />

        <ItemCard
          name="Student ID Card"
          location="Computer Lab"
          date="24 November 2026"
          status="Lost"
        />

      </div>

    </div>
  )
}

export default LostItems