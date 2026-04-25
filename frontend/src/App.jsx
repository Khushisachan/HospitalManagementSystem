import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

import Navbar from './shared/components/layout/Navbar'
import ProtectedRoute from './shared/components/ProtectedRoute'

// Auth pages
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'

// Patient pages
import Home from './features/search/pages/Home'
import DoctorList from './features/search/pages/DoctorList'
import BookAppointment from './features/appointment/pages/BookAppointment'
import MyAppointments from './features/appointment/pages/MyAppointments'
import PatientProfile from './features/patient/pages/PatientProfile'
import MedicalHistory from './features/patient/pages/MedicalHistory'

// Doctor pages
import DoctorDashboard from './features/doctor/pages/DoctorDashboard'
import DoctorSchedule from './features/doctor/pages/DoctorSchedule'
import WritePrescription from './features/doctor/pages/WritePrescription'

// Admin pages
import AdminDashboard from './features/admin/pages/AdminDashboard'
import ManageDoctors from './features/admin/pages/ManageDoctors'
import ManageDepartments from './features/admin/pages/ManageDepartments'
import AllBookings from './features/admin/pages/AllBookings'

/**
 * App.jsx - defines all routes of the application.
 *
 * Public routes: anyone can access (Home, Login, Register, DoctorList)
 * Protected routes: only logged-in users with correct role
 */
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctors" element={<DoctorList />} />

        {/* PATIENT ROUTES */}
        <Route path="/book/:doctorId" element={
          <ProtectedRoute allowedRoles={['PATIENT']}>
            <BookAppointment />
          </ProtectedRoute>
        } />
        <Route path="/my-appointments" element={
          <ProtectedRoute allowedRoles={['PATIENT']}>
            <MyAppointments />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['PATIENT']}>
            <PatientProfile />
          </ProtectedRoute>
        } />
        <Route path="/medical-history" element={
          <ProtectedRoute allowedRoles={['PATIENT']}>
            <MedicalHistory />
          </ProtectedRoute>
        } />

        {/* DOCTOR ROUTES */}
        <Route path="/doctor/dashboard" element={
          <ProtectedRoute allowedRoles={['DOCTOR']}>
            <DoctorDashboard />
          </ProtectedRoute>
        } />
        <Route path="/doctor/schedule" element={
          <ProtectedRoute allowedRoles={['DOCTOR']}>
            <DoctorSchedule />
          </ProtectedRoute>
        } />
        <Route path="/doctor/prescription/:appointmentId" element={
          <ProtectedRoute allowedRoles={['DOCTOR']}>
            <WritePrescription />
          </ProtectedRoute>
        } />

        {/* ADMIN ROUTES */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/doctors" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <ManageDoctors />
          </ProtectedRoute>
        } />
        <Route path="/admin/departments" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <ManageDepartments />
          </ProtectedRoute>
        } />
        <Route path="/admin/appointments" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AllBookings />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
