import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { SettingsContext } from './SettingsContext.js'
import { loadSettings, storeSettings } from './utils/Daugdaug/settings.js'
import Layout from './components/Sanchez/common/Layout.jsx'
import NotFound from './components/Sanchez/common/NotFound.jsx'
import AdminOnly from './components/Sanchez/common/AdminOnly.jsx'

// Sanchez (Objective 5)
import Messages from './pages/Sanchez/Messages.jsx'
import Profile from './pages/Sanchez/Profile.jsx'
import AdminReports from './pages/Sanchez/AdminReports.jsx'
import AdminQuestApproval from './pages/Sanchez/AdminQuestApproval.jsx'
import AdminUsers from './pages/Sanchez/AdminUsers.jsx'
import SavedQuests from './pages/Sanchez/SavedQuests.jsx'

// Dela Cruz
import Landing from './pages/DelaCruz/LandingPage.jsx'
import Dashboard from './pages/DelaCruz/DashBoard.jsx'
import QuestBoard from './pages/DelaCruz/QuestBoard.jsx'
import QuestMoreInfo from './pages/DelaCruz/QuestMoreInfo.jsx'
import MyQuests from './pages/DelaCruz/MyQuests.jsx'

// Daugdaug (Objective 1)
import Settings from './pages/Daugdaug/Settings.jsx'
import Notifications from './pages/Daugdaug/Notifications.jsx'
import NewQuest from './pages/Daugdaug/NewQuest.jsx'

// /admin/quests and /admin/users use Sanchez's pages (team decision);
// Riley's QuestApproval and Hynes's Users stay in their folders, unrouted.

function App() {

  // The settings live here, the closest parent of every page, and go down through SettingsContext.
  const [settings, setSettings] = useState(() => loadSettings())

  function saveSettings(newSettings){
    storeSettings(newSettings)
    setSettings(newSettings)
  }

  return (
    <SettingsContext value = {{ settings, saveSettings}}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Dashboard />} />
          <Route path="/quests" element={<QuestBoard />} />
          <Route path="/quests/:questId" element={<QuestMoreInfo />} />
          <Route path="/my-quests" element={<MyQuests />} />
          <Route path="/new-quest" element={<NewQuest />} />
          <Route path="/saved" element={<SavedQuests />} />
        <Route path="/messages" element={<Messages />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/settings/:tab" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route element={<AdminOnly />}>
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/quests" element={<AdminQuestApproval />} />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </SettingsContext>
  )
}

export default App
