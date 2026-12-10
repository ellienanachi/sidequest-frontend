import { Navigate, Outlet } from 'react-router'
import { CURRENT_USER_ID } from '../../../currentUser.js'
import Nav from './Nav.jsx'

// Every page after login: the sidebar on the left, the page on the right.
// On a phone (under md = 768px) the sidebar becomes a top bar with a menu button.
// Nobody logged in? Back to the landing page.
function Layout() {
  if (!CURRENT_USER_ID) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex min-h-screen flex-col gap-4 p-4 md:flex-row md:gap-9 md:p-9">
      <Nav />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout