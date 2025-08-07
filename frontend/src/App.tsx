import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Login from './modules/users/pages/Login_New'
import Dashboard from './modules/users/pages/Dashboard'
import PatientRegistration from './modules/users/pages/PatientRegistration'
import DoctorRegistration from './modules/users/pages/DoctorRegistration'
import PatientDashboard from './modules/users/pages/PatientDashboard'
import DoctorDashboard from './modules/users/pages/DoctorDashboard'
import AppointmentBooking from './modules/appointments/pages/AppointmentBooking'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/patient-register" element={<PatientRegistration />} />
        <Route path="/patient-registration" element={<PatientRegistration />} />
        <Route path="/doctor-register" element={<DoctorRegistration />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/book-appointment" element={<AppointmentBooking />} />
        <Route path="/appointment-booking" element={<AppointmentBooking />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Hospital website routes */}
        <Route path="/services" element={<HomePage />} />
        <Route path="/physicians" element={<HomePage />} />
        <Route path="/lab-diagnostics" element={<HomePage />} />
        <Route path="/contact" element={<HomePage />} />
        <Route path="/emergency" element={<HomePage />} />
        <Route path="/referral" element={<HomePage />} />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
