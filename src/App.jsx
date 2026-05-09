import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import AppLayout from './components/layout/AppLayout'
import AuthModal from './components/ui/AuthModal'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import Leaderboard from './pages/Leaderboard'
import UserProfile from './pages/UserProfile'
import UploadProject from './pages/UploadProject'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import ProjectDetails from './pages/ProjectDetails'
import CustomCursor from './components/ui/CustomCursor'

export default function App() {
  return (
      <AuthProvider>
        <BrowserRouter>
          <CustomCursor />
          <AuthModal />
          <Routes>
          {/* Public landing */}
          <Route path="/" element={<Landing />} />

          {/* App (with sidebar/topbar) */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile/:username" element={<UserProfile />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="/upload" element={<UploadProject />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
  )
}
