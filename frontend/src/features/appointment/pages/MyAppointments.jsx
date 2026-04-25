import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * MyAppointments.jsx - patient sees all their bookings.
 * Can cancel PENDING or CONFIRMED appointments.
 * Status shown with color coding: PENDING=yellow, CONFIRMED=green, CANCELLED=red.
 */
export default function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/patient/appointments/my')
      setAppointments(res.data)
    } catch {
      toast.error('Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAppointments() }, [])

  const handleCancel = async (id) => {
    try {
      await api.put(`/patient/appointments/${id}/cancel`)
      toast.success('Appointment cancelled')
      fetchAppointments() // refresh list
    } catch (err) {
      toast.error(err.response?.data?.error || 'Cancel failed')
    }
  }

  if (loading) return <p>Loading appointments...</p>

  return (
    <div className="appointments-page">
      <h2>My Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments found. <a href="/doctors">Book one now!</a></p>
      ) : (
        appointments.map(appt => (
          <div key={appt.appointmentId} className={`appt-card status-${appt.status.toLowerCase()}`}>
            <h3>Dr. {appt.doctor?.user?.fullName}</h3>
            <p>{appt.doctor?.specialization}</p>
            <p>Date: {appt.appointmentDate} at {appt.appointmentTime}</p>
            <p>Reason: {appt.reasonForVisit}</p>
            <span className="status-badge">{appt.status}</span>
            {(appt.status === 'PENDING' || appt.status === 'CONFIRMED') && (
              <button onClick={() => handleCancel(appt.appointmentId)}>Cancel</button>
            )}
          </div>
        ))
      )}
    </div>
  )
}
