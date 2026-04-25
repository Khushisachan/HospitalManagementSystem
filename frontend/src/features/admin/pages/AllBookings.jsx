import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * AllBookings.jsx - admin views all appointments in the system.
 * Can filter by status. Can update status of any appointment.
 */
export default function AllBookings() {
  const [appointments, setAppointments] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)

  const fetchAll = () => {
    api.get('/admin/appointments')
      .then(res => setAppointments(res.data))
      .catch(() => toast.error('Failed to load appointments'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  const handleStatus = async (id, status) => {
    try {
      await api.put(`/doctor/appointments/${id}/status?status=${status}`)
      toast.success(`Status updated to ${status}`)
      fetchAll()
    } catch {
      toast.error('Update failed')
    }
  }

  const statusColor = {
    PENDING:   { bg:'#fef3c7', color:'#92400e' },
    CONFIRMED: { bg:'#d1fae5', color:'#065f46' },
    COMPLETED: { bg:'#dbeafe', color:'#1e40af' },
    CANCELLED: { bg:'#fee2e2', color:'#991b1b' },
  }

  const filtered = filter === 'ALL'
    ? appointments
    : appointments.filter(a => a.status === filter)

  if (loading) return <p style={{padding:'2rem'}}>Loading...</p>

  return (
    <div style={{padding:'2rem'}}>
      <h2 style={{color:'#0f766e', marginBottom:'1rem'}}>All Appointments</h2>

      {/* Stats bar */}
      <div style={{display:'flex', gap:'1rem', marginBottom:'1.5rem', flexWrap:'wrap'}}>
        {['ALL','PENDING','CONFIRMED','COMPLETED','CANCELLED'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{
              padding:'.5rem 1.2rem', borderRadius:'20px', border:'none', cursor:'pointer',
              fontWeight:'600', fontSize:'.85rem',
              background: filter===s ? '#0f766e' : '#e2e8f0',
              color: filter===s ? 'white' : '#334155'
            }}>
            {s} ({s==='ALL' ? appointments.length : appointments.filter(a=>a.status===s).length})
          </button>
        ))}
      </div>

      <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
        {filtered.map(appt => (
          <div key={appt.appointmentId} style={{background:'#fff', borderRadius:'12px',
            padding:'1.5rem', boxShadow:'0 2px 8px rgba(0,0,0,.07)',
            display:'flex', justifyContent:'space-between', alignItems:'flex-start',
            flexWrap:'wrap', gap:'1rem'}}>
            <div>
              <h3 style={{margin:'0 0 .3rem', color:'#134e4a'}}>
                #{appt.appointmentId} — {appt.patient?.user?.fullName}
              </h3>
              <p style={{margin:'0 0 .2rem', color:'#64748b', fontSize:'.9rem'}}>
                Doctor: Dr. {appt.doctor?.user?.fullName} ({appt.doctor?.specialization})
              </p>
              <p style={{margin:'0 0 .2rem', color:'#64748b', fontSize:'.9rem'}}>
                {appt.appointmentDate} at {appt.appointmentTime}
              </p>
              <p style={{margin:0, fontSize:'.9rem'}}>Reason: {appt.reasonForVisit}</p>
            </div>
            <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'.5rem'}}>
              <span style={{
                padding:'.3rem .8rem', borderRadius:'20px', fontSize:'.8rem', fontWeight:'600',
                background: statusColor[appt.status]?.bg,
                color: statusColor[appt.status]?.color
              }}>
                {appt.status}
              </span>
              {appt.status === 'PENDING' && (
                <button onClick={() => handleStatus(appt.appointmentId, 'CONFIRMED')}
                  style={{background:'#d1fae5', color:'#065f46', border:'none',
                    padding:'.4rem .9rem', borderRadius:'6px', cursor:'pointer', fontWeight:'600', fontSize:'.85rem'}}>
                  Confirm
                </button>
              )}
              {(appt.status === 'PENDING' || appt.status === 'CONFIRMED') && (
                <button onClick={() => handleStatus(appt.appointmentId, 'CANCELLED')}
                  style={{background:'#fee2e2', color:'#991b1b', border:'none',
                    padding:'.4rem .9rem', borderRadius:'6px', cursor:'pointer', fontWeight:'600', fontSize:'.85rem'}}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{color:'#64748b', textAlign:'center', padding:'2rem'}}>No appointments found.</p>
        )}
      </div>
    </div>
  )
}
