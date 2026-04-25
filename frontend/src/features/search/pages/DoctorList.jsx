import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * DoctorList.jsx - shows all available doctors with filter by department.
 * Any user (even not logged in) can browse doctors.
 * Only logged-in PATIENTS can click "Book Appointment".
 */
export default function DoctorList() {
  const [doctors, setDoctors] = useState([])
  const [departments, setDepartments] = useState([])
  const [selectedDept, setSelectedDept] = useState('')
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector(state => state.auth)

  useEffect(() => {
    api.get('/doctors').then(res => setDoctors(res.data))
    api.get('/doctors/departments').then(res => setDepartments(res.data))
  }, [])

  const handleBook = (doctorId) => {
    if (!isAuthenticated) {
      toast.info('Please login to book an appointment')
      navigate('/login')
      return
    }
    if (user.role !== 'PATIENT') {
      toast.warning('Only patients can book appointments')
      return
    }
    navigate(`/book/${doctorId}`)
  }

  const filtered = selectedDept
    ? doctors.filter(d => d.department?.departmentId === parseInt(selectedDept))
    : doctors

  return (
    <div className="doctor-list-page">
      <h2>Find a Doctor</h2>

      <select onChange={e => setSelectedDept(e.target.value)} className="dept-filter">
        <option value="">All Departments</option>
        {departments.map(d => (
          <option key={d.departmentId} value={d.departmentId}>{d.name}</option>
        ))}
      </select>

      <div className="doctors-grid">
        {filtered.map(doctor => (
          <div key={doctor.doctorId} className="doctor-card">
            <div className="doctor-avatar">👨‍⚕️</div>
            <h3>Dr. {doctor.user?.fullName}</h3>
            <p className="specialization">{doctor.specialization}</p>
            <p className="dept">{doctor.department?.name}</p>
            <p>{doctor.qualification}</p>
            <p>{doctor.experienceYears} years experience</p>
            <p className="fee">Fee: ₹{doctor.consultationFee}</p>
            <p className="availability">Available: {doctor.availableDays}</p>
            <button onClick={() => handleBook(doctor.doctorId)} className="btn-book">
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
