import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className="navbar">
      <Link className="logo" to="/">LostLink</Link>

      <div className="profile">
        Welcome, User
      </div>
    </header>
  )
}

export default Navbar