import React from 'react'
import StatsCard from '../components/StatsCard'
import ItemCard from '../components/ItemCard'

const Dashboard = () => {
  return (
    <div>

      <h2 className="page-title">Dashboard Overview</h2>

      <p className="page-description">
        Welcome to LostLink! Manage your lost and found items here.
      </p>

      <div className="stats-grid">

        <StatsCard title="Lost Items" count={25} />

        <StatsCard title="Found Items" count={18} />

        <StatsCard title="Recovered Items" count={12} />

        <StatsCard title="Pending Reports" count={6} />

      </div>

      <h3 className="section-heading">Recent Reports</h3>

      <div className="item-grid">

        <ItemCard
          name="Black Wallet"
          location="College Library"
          date="26 November 2026"
          status="Lost"
        />

        <ItemCard
          name="Blue Water Bottle"
          location="Canteen"
          date="25 November 2026"
          status="Found"
        />

        <ItemCard
          name="Wireless Earbuds"
          location="Classroom"
          date="24 November 2026"
          status="Lost"
        />

      </div>

    </div>
  )
}

export default Dashboard