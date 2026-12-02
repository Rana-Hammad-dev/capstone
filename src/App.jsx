
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProfileSettings from './components/ProfileSettings.jsx'
import Home from './pages/Home.jsx'
import HealthCheck from './pages/HealthCheck.jsx'
import MotionLab from './pages/MotionLab.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<ProfileSettings />} />
          <Route path="/health" element={<HealthCheck />} />
          <Route path="/motion-lab" element={<MotionLab />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
