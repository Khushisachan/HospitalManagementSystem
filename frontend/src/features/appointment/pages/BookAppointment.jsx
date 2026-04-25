import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * BookAppointment.jsx - patient selects date, time, reason and books.
 *
 * useParams() reads :doctorId from the URL (/book/5)
 * On submit: POST /api/patient/appointments/book
 * Server checks slot availability, prevents double-booking,
 * saves appointment as PENDING, sends confirmation email.
 */
export default function BookAppointment() {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [form, setForm] = useState({
    doctorId: parseInt(doctorId),
    appointmentDate: '',
    appointmentTime: '',
    reasonForVisit: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Fetch doctor details to show who the patient is booking with
    api.get(`/doctors/${doctorId}`)
      .then(res => setDoctor(res.data))
      .catch(() => toast.error('Doctor not found'))
  }, [doctorId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/patient/appointments/book', form)
      toast.success('Appointment booked! Check your email for confirmation.')
      navigate('/my-appointments')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Booking failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="booking-container">
      {doctor && (
        <div className="doctor-summary">
          <h2>Book with Dr. {doctor.user?.fullName}</h2>
          <p>{doctor.specialization} | {doctor.department?.name}</p>
          <p>Available: {doctor.availableDays} | {doctor.availableTime}</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="booking-form">
        <input type="date" required
          min={new Date().toISOString().split('T')[0]}
          onChange={e => setForm({...form, appointmentDate: e.target.value})} />
        <input type="time" required
          onChange={e => setForm({...form, appointmentTime: e.target.value})} />
        <textarea placeholder="Reason for visit (symptoms, concerns...)" required
          onChange={e => setForm({...form, reasonForVisit: e.target.value})} />
        <button type="submit" disabled={loading}>
          {loading ? 'Booking...' : 'Confirm Appointment'}
        </button>
      </form>
    </div>
  )
}
