import { useEffect, useState } from 'react'
import Messages from './pages/Sanchez/Messages.jsx'

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    function handleHashChange() {
      setHash(window.location.hash)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  if (hash === '#/messages') return <Messages />
  return (
    <p className="p-6">
      <a href="#/messages" className="underline">Open Messages</a>
    </p>
  )
}

export default App