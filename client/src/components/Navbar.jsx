import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">InvoiceApp</Link>
      <div className="navbar-links">
        <Link to="/">Dashboard</Link>
        <Link to="/clients">Clients</Link>
        <Link to="/invoices">Invoices</Link>
        <Link to="/messages">Messages</Link>
        <span className="navbar-user">{user?.name}</span>
        <button className="btn btn-primary" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  )
}

export default Navbar