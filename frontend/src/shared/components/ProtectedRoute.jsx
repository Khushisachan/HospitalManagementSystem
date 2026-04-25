import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

/**
 * ProtectedRoute.jsx - guards routes from unauthorized access.
 *
 * Props:
 *   children - the component to render if access is granted
 *   allowedRoles - array of roles that can access this route ['PATIENT', 'ADMIN']
 *
 * Logic:
 *   1. If not logged in → redirect to /login
 *   2. If logged in but wrong role → redirect to / (home)
 *   3. If correct role → render the component
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useSelector(state => state.auth)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }

  return children
}
