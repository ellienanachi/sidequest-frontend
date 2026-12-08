import { Outlet } from 'react-router'
import Nav from './Nav.jsx'

function Layout() {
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