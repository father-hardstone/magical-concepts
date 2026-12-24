import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Waypoint from './concepts/waypoint/Waypoint'
import Rome from './concepts/rome/Rome'
import CelestialSkyComplication from './concepts/celestial-sky-complication/CelestialSkyComplication'
import NotFound from './pages/NotFound'
import usePageTitle from './hooks/usePageTitle'

function AppContent() {
  usePageTitle()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/concepts/waypoint" element={<Waypoint />} />
      <Route path="/concepts/rome" element={<Rome />} />
      <Route path="/concepts/celestial-sky-complication" element={<CelestialSkyComplication />} />
      {/* old addresses */}
      <Route path="/concepts/tourist-destination" element={<Navigate to="/concepts/waypoint" replace />} />
      <Route path="/concepts/tourist-destination-two" element={<Navigate to="/concepts/rome" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
