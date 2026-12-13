import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.js'
import PageMessage from '../ui/PageMessage.jsx'

function ProtectedRoute() {
  const { session, loading } = useAuth()

  if (loading) {
    return <PageMessage>Loading…</PageMessage>
  }

  if (!session) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
