import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="sidebar">

      <h3>MAIN MENU</h3>

      <ul>
        <li>
          <NavLink to="/">Dashboard</NavLink>
        </li>

        <li>
          <NavLink to="/lost-items">Lost Items</NavLink>
        </li>

        <li>
          <NavLink to="/found-items">Found Items</NavLink>
        </li>

        <li>
          <NavLink to="/my-reports">My Reports</NavLink>
        </li>

        <li>
          <NavLink to="/notifications">Notifications</NavLink>
        </li>
      </ul>

    </div>
  )
}

export default Sidebar