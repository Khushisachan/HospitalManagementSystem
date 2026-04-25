import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * WritePrescription.jsx - doctor fills in medicines, diagnosis, instructions.
 * Linked to a specific appointment via appointmentId URL param.
 * POST /api/doctor/prescriptions/write
 */
export default function WritePrescription() {
  const { appointmentId } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    appointmentId: parseInt(appointmentId),
    medicines: '',
    diagnosis: '',
    instructions: '',
    followUpDate: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/doctor/prescriptions/write', form)
      toast.success('Prescription saved!')
      navigate('/doctor/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save prescription')
    }
  }

  return (
    <div className="prescription-page">
      <h2>Write Prescription</h2>
      <p>Appointment ID: #{appointmentId}</p>
      <form onSubmit={handleSubmit}>
        <label>Diagnosis</label>
        <textarea placeholder="Patient diagnosis..." required
          onChange={e => setForm({...form, diagnosis: e.target.value})} />

        <label>Medicines (one per line)</label>
        <textarea placeholder="Paracetamol 500mg - twice daily..." required
          onChange={e => setForm({...form, medicines: e.target.value})} />

        <label>Instructions</label>
        <textarea placeholder="Drink 8 glasses of water, rest for 3 days..."
          onChange={e => setForm({...form, instructions: e.target.value})} />

        <label>Follow-up Date</label>
        <input type="date"
          onChange={e => setForm({...form, followUpDate: e.target.value})} />

        <button type="submit">Save Prescription</button>
      </form>
    </div>
  )
}
