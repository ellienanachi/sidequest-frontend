import { Navigate, Outlet } from 'react-router'
import { CURRENT_USER_ID } from '../../../currentUser.js'
import Nav from './Nav.jsx'

// Every page after login: the sidebar on the left, the page on the right.
// Nobody logged in? Back to the landing page.
function Layout() {
  if (!CURRENT_USER_ID) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex min-h-screen gap-9 p-9">
      <Nav />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
