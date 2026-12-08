import { Routes, Route } from 'react-router'
import Layout from './components/Sanchez/common/Layout.jsx'
import NotFound from './components/Sanchez/common/NotFound.jsx'
import Messages from './pages/Sanchez/Messages.jsx'


/* DELA CRUZ IMPORT*/
import Landing from './pages/DelaCruz/LandingPage.jsx' 
import Dashboard from './pages/DelaCruz/Dashboard.jsx';     
import MyQuests from './pages/DelaCruz/MyQuests.jsx'  
import QuestApproval from './pages/DelaCruz/admin/QuestApproval.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />   

      <Route element={<Layout />}>

        <Route path="/home" element={<Dashboard />} />
        <Route path="/my-quests" element={<MyQuests />} />
        <Route path="/admin/quests" element={<QuestApproval />} />
        
        <Route path="/messages" element={<Messages />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App