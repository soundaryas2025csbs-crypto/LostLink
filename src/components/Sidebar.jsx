import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h3>MAIN MENU</h3>

      <nav aria-label="Main navigation">
        <ul>
          <li>
            <NavLink to="/" end>Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/lost-items">Lost Items</NavLink>
          </li>
          <li>
            <NavLink to="/found-items">Found Items</NavLink>
          </li>
          <li>
            <NavLink to="/report-item">Report Item</NavLink>
          </li>
          <li>
            <NavLink to="/my-reports">My Reports</NavLink>
          </li>
          <li>
            <NavLink to="/notifications">Notifications</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar