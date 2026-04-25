import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * DoctorDashboard.jsx - doctor sees their appointments.
 * Can CONFIRM pending ones, mark as COMPLETED, navigate to write prescription.
 */
export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/doctor/appointments/my')
      .then(res => setAppointments(res.data))
      .catch(() => toast.error('Failed to load schedule'))
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/doctor/appointments/${id}/status?status=${status}`)
      toast.success(`Appointment ${status.toLowerCase()}`)
      // Refresh
      const res = await api.get('/doctor/appointments/my')
      setAppointments(res.data)
    } catch (err) {
      toast.error('Update failed')
    }
  }

  return (
    <div className="doctor-dashboard">
      <h2>My Schedule</h2>
      {appointments.map(appt => (
        <div key={appt.appointmentId} className="appt-card">
          <h3>{appt.patient?.user?.fullName}</h3>
          <p>Date: {appt.appointmentDate} | Time: {appt.appointmentTime}</p>
          <p>Reason: {appt.reasonForVisit}</p>
          <span className="status-badge">{appt.status}</span>
          <div className="appt-actions">
            {appt.status === 'PENDING' && (
              <button onClick={() => updateStatus(appt.appointmentId, 'CONFIRMED')}>Confirm</button>
            )}
            {appt.status === 'CONFIRMED' && (
              <>
                <button onClick={() => updateStatus(appt.appointmentId, 'COMPLETED')}>Mark Complete</button>
                <button onClick={() => navigate(`/doctor/prescription/${appt.appointmentId}`)}>
                  Write Prescription
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
