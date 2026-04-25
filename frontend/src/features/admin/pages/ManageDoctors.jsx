import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * ManageDoctors.jsx - admin adds new doctors and deactivates existing ones.
 * Creates user account + doctor profile in one API call.
 */
export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([])
  const [departments, setDepartments] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    fullName:'', email:'', password:'', phone:'',
    specialization:'', qualification:'', consultationFee:'',
    availableDays:'MON,WED,FRI', availableTime:'09:00 - 13:00',
    departmentId:'', experienceYears:''
  })

  const fetchDoctors = () =>
    api.get('/doctors').then(res => setDoctors(res.data))

  useEffect(() => {
    fetchDoctors()
    api.get('/doctors/departments').then(res => setDepartments(res.data))
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post('/admin/doctors', form)
      toast.success('Doctor added successfully!')
      setShowForm(false)
      fetchDoctors()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add doctor')
    }
  }

  const handleDeactivate = async (id) => {
    if (!window.confirm('Deactivate this doctor?')) return
    try {
      await api.put(`/admin/doctors/${id}/deactivate`)
      toast.success('Doctor deactivated')
      fetchDoctors()
    } catch {
      toast.error('Failed to deactivate')
    }
  }

  const inputStyle = {
    padding:'.7rem', border:'1px solid #e2e8f0',
    borderRadius:'8px', fontSize:'1rem', width:'100%'
  }

  return (
    <div style={{padding:'2rem'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
        <h2 style={{color:'#0f766e', margin:0}}>Manage Doctors</h2>
        <button onClick={() => setShowForm(!showForm)}
          style={{background:'#0f766e', color:'white', padding:'.7rem 1.5rem',
            border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600'}}>
          {showForm ? 'Cancel' : '+ Add Doctor'}
        </button>
      </div>

      {showForm && (
        <div style={{background:'#fff', borderRadius:'12px', padding:'2rem',
          boxShadow:'0 4px 12px rgba(0,0,0,.08)', marginBottom:'2rem'}}>
          <h3 style={{color:'#134e4a', marginBottom:'1.5rem'}}>Add New Doctor</h3>
          <form onSubmit={handleAdd} style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
            <input placeholder="Full Name *" required style={inputStyle}
              onChange={e => setForm({...form, fullName: e.target.value})} />
            <input type="email" placeholder="Email *" required style={inputStyle}
              onChange={e => setForm({...form, email: e.target.value})} />
            <input type="password" placeholder="Password *" required style={inputStyle}
              onChange={e => setForm({...form, password: e.target.value})} />
            <input placeholder="Phone" style={inputStyle}
              onChange={e => setForm({...form, phone: e.target.value})} />
            <input placeholder="Specialization (e.g. Cardiologist) *" required style={inputStyle}
              onChange={e => setForm({...form, specialization: e.target.value})} />
            <input placeholder="Qualification (e.g. MBBS, MD) *" required style={inputStyle}
              onChange={e => setForm({...form, qualification: e.target.value})} />
            <input placeholder="Consultation Fee (INR)" style={inputStyle}
              onChange={e => setForm({...form, consultationFee: e.target.value})} />
            <input placeholder="Experience Years" type="number" style={inputStyle}
              onChange={e => setForm({...form, experienceYears: e.target.value})} />
            <input placeholder="Available Days (e.g. MON,WED,FRI)" style={inputStyle}
              defaultValue="MON,WED,FRI"
              onChange={e => setForm({...form, availableDays: e.target.value})} />
            <input placeholder="Available Time (e.g. 09:00 - 13:00)" style={inputStyle}
              defaultValue="09:00 - 13:00"
              onChange={e => setForm({...form, availableTime: e.target.value})} />
            <select required style={inputStyle}
              onChange={e => setForm({...form, departmentId: e.target.value})}>
              <option value="">Select Department *</option>
              {departments.map(d => (
                <option key={d.departmentId} value={d.departmentId}>{d.name}</option>
              ))}
            </select>
            <div style={{gridColumn:'1 / -1'}}>
              <button type="submit"
                style={{background:'#0f766e', color:'white', padding:'.8rem 2rem',
                  border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600', fontSize:'1rem'}}>
                Save Doctor
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:'1.5rem'}}>
        {doctors.map(doc => (
          <div key={doc.doctorId} style={{background:'#fff', borderRadius:'12px',
            padding:'1.5rem', boxShadow:'0 2px 8px rgba(0,0,0,.07)'}}>
            <div style={{fontSize:'2.5rem', textAlign:'center', marginBottom:'.5rem'}}>👨‍⚕️</div>
            <h3 style={{color:'#134e4a', margin:'0 0 .3rem'}}>{doc.user?.fullName}</h3>
            <p style={{color:'#0f766e', fontWeight:'600', margin:'0 0 .3rem'}}>{doc.specialization}</p>
            <p style={{color:'#64748b', margin:'0 0 .3rem', fontSize:'.9rem'}}>{doc.department?.name}</p>
            <p style={{margin:'0 0 .3rem', fontSize:'.9rem'}}>{doc.qualification}</p>
            <p style={{margin:'0 0 .8rem', fontSize:'.9rem'}}>Fee: ₹{doc.consultationFee}</p>
            <span style={{
              padding:'.3rem .8rem', borderRadius:'20px', fontSize:'.8rem', fontWeight:'600',
              background: doc.active ? '#d1fae5' : '#fee2e2',
              color: doc.active ? '#065f46' : '#991b1b'
            }}>
              {doc.active ? 'Active' : 'Inactive'}
            </span>
            {doc.active && (
              <button onClick={() => handleDeactivate(doc.doctorId)}
                style={{display:'block', marginTop:'.8rem', background:'#fee2e2',
                  color:'#991b1b', border:'none', padding:'.5rem 1rem',
                  borderRadius:'6px', cursor:'pointer', fontWeight:'600', fontSize:'.85rem'}}>
                Deactivate
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
