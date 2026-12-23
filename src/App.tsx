
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/signup'
import Home from './pages/homepage'
import OrganizerPending from './pages/organizer-pending'
import AdminDashboard from './pages/admin-dashboard'
import Landing from './pages/landing'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Customer Signup */}
        <Route
          path="/customer-signup"
          element={<Signup defaultRole="customer" />}
        />

        {/* Organizer Signup */}
        <Route
          path="/organizer-signup"
          element={<Signup defaultRole="organizer" />}
        />

        {/* Customer Homepage */}
        <Route path="/home" element={<Home />} />

        {/* Organizer Approval Pending */}
        <Route
          path="/organizer-pending"
          element={<OrganizerPending />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* Default Route */}
       <Route path="/" element={<Landing />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
