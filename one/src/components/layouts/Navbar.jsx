import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link to="/" className="logo">Pattay</Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login">Log in</NavLink>
          <Link to="/register" className="btn">Sign up</Link>
        </nav>
      </div>
    </header>
  )
}
