import { Routes, Route } from 'react-router'
import Layout from './components/Sanchez/common/Layout.jsx'
import NotFound from './components/Sanchez/common/NotFound.jsx'
import Messages from './pages/Sanchez/Messages.jsx'
import Notifications from './pages/Daugdaug/Notifcations.jsx'
import Settings from './pages/Daugdaug/Settings.jsx'
import NewQuest from './pages/Daugdaug/NewQuest.jsx'
import Users from './components/Daugdaug/admin/Users.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/:tab" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/new-quest" element={<NewQuest />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App