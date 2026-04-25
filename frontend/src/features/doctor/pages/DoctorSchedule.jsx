import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * DoctorSchedule.jsx - doctor views appointments filtered by date.
 * Quickly see who is coming today or on a specific date.
 */
export default function DoctorSchedule() {
  const [appointments, setAppointments] = useState([])
  const [filterDate, setFilterDate] = useState('')

  useEffect(() => {
    api.get('/doctor/appointments/my')
      .then(res => setAppointments(res.data))
      .catch(() => toast.error('Failed to load schedule'))
  }, [])

  const filtered = filterDate
    ? appointments.filter(a => a.appointmentDate === filterDate)
    : appointments

  const today = new Date().toISOString().split('T')[0]
  const todayCount = appointments.filter(a => a.appointmentDate === today).length

  return (
    <div style={{padding:'2rem'}}>
      <h2 style={{color:'#0f766e', marginBottom:'1rem'}}>My Schedule</h2>

      <div style={{background:'#f0fdfa', border:'1px solid #99f6e4',
        borderRadius:'10px', padding:'1rem', marginBottom:'1.5rem',
        display:'flex', gap:'2rem', alignItems:'center'}}>
        <div>
          <strong style={{fontSize:'1.8rem', color:'#0f766e'}}>{todayCount}</strong>
          <p style={{margin:0, color:'#64748b', fontSize:'.9rem'}}>Today's Appointments</p>
        </div>
        <div>
          <strong style={{fontSize:'1.8rem', color:'#0f766e'}}>{appointments.length}</strong>
          <p style={{margin:0, color:'#64748b', fontSize:'.9rem'}}>Total Appointments</p>
        </div>
      </div>

      <div style={{marginBottom:'1rem'}}>
        <label style={{fontWeight:'600', color:'#334155', marginRight:'1rem'}}>Filter by Date:</label>
        <input type="date" value={filterDate}
          onChange={e => setFilterDate(e.target.value)}
          style={{padding:'.5rem .8rem', border:'1px solid #e2e8f0', borderRadius:'8px'}} />
        {filterDate && (
          <button onClick={() => setFilterDate('')}
            style={{marginLeft:'.5rem', padding:'.5rem .8rem', background:'#e2e8f0',
              border:'none', borderRadius:'8px', cursor:'pointer'}}>
            Clear
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p style={{color:'#64748b'}}>No appointments found for selected date.</p>
      ) : (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          {filtered.map(appt => (
            <div key={appt.appointmentId} style={{background:'#fff', borderRadius:'12px',
              padding:'1.5rem', boxShadow:'0 2px 8px rgba(0,0,0,.07)'}}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <h3 style={{margin:0, color:'#134e4a'}}>
                  {appt.patient?.user?.fullName}
                </h3>
                <span style={{
                  padding:'.3rem .8rem', borderRadius:'20px', fontSize:'.8rem', fontWeight:'600',
                  background: appt.status==='CONFIRMED' ? '#d1fae5' : appt.status==='PENDING' ? '#fef3c7' : '#fee2e2',
                  color: appt.status==='CONFIRMED' ? '#065f46' : appt.status==='PENDING' ? '#92400e' : '#991b1b'
                }}>
                  {appt.status}
                </span>
              </div>
              <p style={{margin:'.4rem 0', color:'#64748b'}}>
                {appt.appointmentDate} at {appt.appointmentTime}
              </p>
              <p style={{margin:0, color:'#334155'}}>Reason: {appt.reasonForVisit}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
