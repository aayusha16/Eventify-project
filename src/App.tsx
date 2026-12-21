
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/signup'
import Home from './pages/homepage'

function App() { //create the app component
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route
          path="/customer-signup"
          element={<Signup defaultRole="customer" />}
        />

        <Route
          path="/organizer-signup"
          element={<Signup defaultRole="organizer" />}
        />

        <Route path="/home" element={<Home />} />

        <Route path="/" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
