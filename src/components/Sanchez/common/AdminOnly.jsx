import { Navigate, Outlet } from 'react-router'
import { getMe } from '../../../currentUser.js'

// Wraps the /admin pages in App.jsx. Students who open one go to their dashboard.
// The backend checks the admin role again on every admin action.
function AdminOnly() {
  const me = getMe()
  if (!me || me.role !== 'ADMIN') return <Navigate to="/home" replace />
  return <Outlet />
}

export default AdminOnly
