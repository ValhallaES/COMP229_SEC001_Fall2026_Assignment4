import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './auth-context.js'

export default function PrivateRoute({ children, adminOnly = false }) {
  const { user, isAdmin } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/signin" state={{ from: location }} replace />
  }
  if (adminOnly && !isAdmin) {
    return (
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2>Access denied</h2>
        <p>Only the admin can open this page.</p>
      </div>
    )
  }
  return children
}
