
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/signup'
import Home from './pages/homepage'
import OrganizerPending from './pages/organizer-pending'
import AdminDashboard from './pages/admin-dashboard'
import Landing from './pages/landing'
import OrganizerDashboard from './pages/organizer_dashboard'
import CustomerDashboard from './pages/customer_dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Customer Signup */}
        <Route
          path="/customer-signup"
          element={<Signup defaultRole="customer" />}

        />
        <Route
  path="/customer-dashboard"
  element={<CustomerDashboard />}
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

        {/* Organizer Dashboard */}
        <Route
          path="/organizer-dashboard"
          element={<OrganizerDashboard />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
