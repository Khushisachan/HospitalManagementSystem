import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { setCredentials } from '../authSlice'
import api from '../../../api/axios'

/**
 * Register.jsx - new user registration.
 * Role is selected by the user: PATIENT (default) or DOCTOR.
 * Admin accounts are created manually in DB for security.
 *
 * On submit:
 *   1. POST /api/auth/register
 *   2. Server auto-creates patient profile if role=PATIENT
 *   3. Returns JWT token
 *   4. Dispatch to Redux, navigate to home
 */
export default function Register() {
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', phone: '', role: 'PATIENT'
  })
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/auth/register', form)
      const { token, role, userId } = res.data
      dispatch(setCredentials({ token, role, userId, name: form.fullName }))
      toast.success('Account created successfully!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Full Name" required
            onChange={e => setForm({...form, fullName: e.target.value})} />
          <input type="email" placeholder="Email" required
            onChange={e => setForm({...form, email: e.target.value})} />
          <input type="password" placeholder="Password (min 6 chars)" required
            onChange={e => setForm({...form, password: e.target.value})} />
          <input placeholder="Phone Number"
            onChange={e => setForm({...form, phone: e.target.value})} />
          <select onChange={e => setForm({...form, role: e.target.value})}>
            <option value="PATIENT">Register as Patient</option>
            <option value="DOCTOR">Register as Doctor</option>
          </select>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}
