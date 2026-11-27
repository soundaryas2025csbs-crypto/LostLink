import React from 'react'
import ItemCard from '../components/ItemCard'

const MyReports = () => {
  return (
    <div>

      <h2 className="page-title">My Reports</h2>

      <p className="page-description">
        View and manage your reported items.
      </p>

      <div className="item-grid">

        <ItemCard
          name="Black Wallet"
          location="College Library"
          date="26 November 2026"
          status="Lost"
        />

        <ItemCard
          name="Blue Water Bottle"
          location="College Canteen"
          date="25 November 2026"
          status="Found"
        />

      </div>

    </div>
  )
}

export default MyReports