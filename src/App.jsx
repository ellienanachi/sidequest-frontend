import { Navigate, Routes, Route } from 'react-router'
import Layout from './components/Sanchez/common/Layout.jsx'
import NotFound from './components/Sanchez/common/NotFound.jsx'

// Sanchez (Objective 5)
import Messages from './pages/Sanchez/Messages.jsx'
import Profile from './pages/Sanchez/Profile.jsx'
import AdminReports from './pages/Sanchez/AdminReports.jsx'
import AdminQuestApproval from './pages/Sanchez/AdminQuestApproval.jsx'
import AdminUsers from './pages/Sanchez/AdminUsers.jsx'

// Daugdaug (Objective 1)
import Notifications from './pages/Daugdaug/Notifications.jsx'
import NewQuest from './pages/Daugdaug/NewQuest.jsx'

// Not routed yet (their pages still import files that aren't on their branches):
// DelaCruz LandingPage, DashBoard, QuestBoard, QuestMoreInfo, MyQuests; Daugdaug Settings.
// Riley's QuestApproval and Hynes's Users stay unrouted: /admin/quests and /admin/users use Sanchez's pages.

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/messages" replace />} />
      <Route element={<Layout />}>
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/:userId" element={<Profile />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/quests" element={<AdminQuestApproval />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/new-quest" element={<NewQuest />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App