import AdminUsers from './pages/Sanchez/AdminUsers.jsx'
import AdminQuestApproval from "./pages/Sanchez/AdminQuestApproval.jsx";
import AdminReports from "./pages/Sanchez/AdminReports.jsx";
import Profile from "./pages/Sanchez/Profile.jsx";
import { Navigate, Routes, Route } from "react-router";
import Layout from "./components/Sanchez/common/Layout.jsx";
import NotFound from "./components/Sanchez/common/NotFound.jsx";
import Messages from "./pages/Sanchez/Messages.jsx";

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
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
