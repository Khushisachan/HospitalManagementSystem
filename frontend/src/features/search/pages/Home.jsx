import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

/**
 * Home.jsx - landing page of the hospital.
 * Shows hero section, features, quick access to book appointments.
 */
export default function Home() {
  const { isAuthenticated, user } = useSelector(state => state.auth)

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Your Health, Our Priority</h1>
        <p>Book appointments with top doctors. Manage your health records. All in one place.</p>
        {!isAuthenticated ? (
          <Link to="/register" className="btn-primary">Get Started</Link>
        ) : (
          <Link to="/doctors" className="btn-primary">Find a Doctor</Link>
        )}
      </section>

      <section className="features">
        <div className="feature-card">
          <span>🩺</span>
          <h3>Expert Doctors</h3>
          <p>Specialists across 20+ departments</p>
        </div>
        <div className="feature-card">
          <span>📅</span>
          <h3>Easy Booking</h3>
          <p>Book in seconds, get email confirmation</p>
        </div>
        <div className="feature-card">
          <span>📋</span>
          <h3>Medical Records</h3>
          <p>All your health history in one place</p>
        </div>
        <div className="feature-card">
          <span>💊</span>
          <h3>Digital Prescriptions</h3>
          <p>Access prescriptions anytime</p>
        </div>
      </section>
    </div>
  )
}
