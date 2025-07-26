import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import { useAuth } from '../lib/http/useAuth'
import LoginPage from '../pages/LoginPage'
import HotelsPage from '../pages/HotelsPage'
import HomePage from '../pages/HomePage'
import HotelDetailPage from '../pages/HotelDetails'

const PrivateRoute = () => {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<HomePage />} />
      <Route element={<PrivateRoute />}>
        <Route path="/hotels" element={<HotelsPage />} />
        <Route path="/hotels/:place_id" element={<HotelDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
