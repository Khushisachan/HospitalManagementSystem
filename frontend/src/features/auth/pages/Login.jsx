import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { setCredentials } from '../authSlice'
import api from '../../../api/axios'

/**
 * Login.jsx - patient/doctor/admin login form.
 *
 * On submit:
 *   1. POST /api/auth/login with email + password
 *   2. Server returns { token, role, userId, name }
 *   3. We dispatch setCredentials to Redux (which saves to localStorage)
 *   4. Navigate to correct dashboard based on role
 */
export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/auth/login', form)
      const { token, role, userId, name } = res.data

      dispatch(setCredentials({ token, role, userId, name }))
      toast.success(`Welcome back, ${name}!`)

      // Redirect based on role
      if (role === 'ADMIN')   navigate('/admin/dashboard')
      else if (role === 'DOCTOR') navigate('/doctor/dashboard')
      else                    navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign In to HMS</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email" placeholder="Email"
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
            required
          />
          <input
            type="password" placeholder="Password"
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p>Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  )
}
