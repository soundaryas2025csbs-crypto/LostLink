import React from 'react'
import ItemCard from '../components/ItemCard'

const FoundItems = () => {
  return (
    <div>

      <h2 className="page-title">Found Items</h2>

      <p className="page-description">
        Browse items recently found by other users.
      </p>

      <div className="item-grid">

        <ItemCard
          name="Blue Water Bottle"
          location="College Canteen"
          date="26 November 2026"
          status="Found"
        />

        <ItemCard
          name="Black Backpack"
          location="Library"
          date="25 November 2026"
          status="Found"
        />

        <ItemCard
          name="Wireless Earbuds"
          location="Classroom"
          date="24 November 2026"
          status="Found"
        />

      </div>

    </div>
  )
}

export default FoundItems