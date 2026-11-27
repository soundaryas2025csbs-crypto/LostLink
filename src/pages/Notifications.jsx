import React from 'react'

const Notifications = () => {
  return (
    <div>

      <h2 className="page-title">Notifications</h2>

      <p className="page-description">
        Check the latest updates about your items.
      </p>

      <div className="notification-card">

        <h3>New Item Found</h3>
        <p>A black wallet was found in the college library.</p>

      </div>

      <div className="notification-card">

        <h3>Report Updated</h3>
        <p>Your lost item report has been updated.</p>

      </div>

      <div className="notification-card">

        <h3>New Match</h3>
        <p>A similar item has been reported.</p>

      </div>

    </div>
  )
}

export default Notifications