import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../../../features/auth/authSlice'

/**
 * Navbar.jsx - top navigation bar.
 * Shows different links based on user role.
 * useSelector reads auth state from Redux store.
 * logout dispatches to clear Redux + localStorage.
 */
export default function Navbar() {
  const { isAuthenticated, user } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🏥 HMS</Link>

      <div className="navbar-links">
        <Link to="/doctors">Find Doctors</Link>

        {/* Show links based on role */}
        {isAuthenticated && user?.role === 'PATIENT' && (
          <>
            <Link to="/my-appointments">My Appointments</Link>
            <Link to="/medical-history">Medical History</Link>
            <Link to="/profile">Profile</Link>
          </>
        )}

        {isAuthenticated && user?.role === 'DOCTOR' && (
          <>
            <Link to="/doctor/dashboard">Dashboard</Link>
            <Link to="/doctor/schedule">Schedule</Link>
          </>
        )}

        {isAuthenticated && user?.role === 'ADMIN' && (
          <>
            <Link to="/admin/dashboard">Dashboard</Link>
            <Link to="/admin/doctors">Doctors</Link>
            <Link to="/admin/departments">Departments</Link>
            <Link to="/admin/appointments">All Bookings</Link>
          </>
        )}

        {isAuthenticated ? (
          <button onClick={handleLogout} className="btn-logout">
            Logout ({user?.name})
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
