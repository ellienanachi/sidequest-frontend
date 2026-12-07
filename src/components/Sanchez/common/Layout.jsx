import Nav from './Nav.jsx'

function Layout({ hash, children }) {
  return (
    <div className="flex min-h-screen gap-9 p-9">
      <Nav hash={hash} />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}

export default Layout