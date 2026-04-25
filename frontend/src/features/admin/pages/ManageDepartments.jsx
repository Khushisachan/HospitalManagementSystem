import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * ManageDepartments.jsx - admin creates hospital departments.
 * Each department has a name and description.
 */
export default function ManageDepartments() {
  const [departments, setDepartments] = useState([])
  const [form, setForm] = useState({ name: '', description: '' })
  const [showForm, setShowForm] = useState(false)

  const fetchDepts = () =>
    api.get('/doctors/departments').then(res => setDepartments(res.data))

  useEffect(() => { fetchDepts() }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post('/admin/departments', form)
      toast.success('Department created!')
      setShowForm(false)
      setForm({ name: '', description: '' })
      fetchDepts()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create department')
    }
  }

  const icons = ['🫀','🧠','🦴','👁️','🦷','🫁','🩸','💊','🔬','🩺']

  return (
    <div style={{padding:'2rem'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
        <h2 style={{color:'#0f766e', margin:0}}>Departments</h2>
        <button onClick={() => setShowForm(!showForm)}
          style={{background:'#0f766e', color:'white', padding:'.7rem 1.5rem',
            border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600'}}>
          {showForm ? 'Cancel' : '+ Add Department'}
        </button>
      </div>

      {showForm && (
        <div style={{background:'#fff', borderRadius:'12px', padding:'2rem',
          boxShadow:'0 4px 12px rgba(0,0,0,.08)', marginBottom:'2rem', maxWidth:'500px'}}>
          <h3 style={{color:'#134e4a', marginBottom:'1rem'}}>New Department</h3>
          <form onSubmit={handleAdd} style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
            <input placeholder="Department Name (e.g. Cardiology) *" required
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              style={{padding:'.7rem', border:'1px solid #e2e8f0', borderRadius:'8px', fontSize:'1rem'}} />
            <textarea placeholder="Description (optional)"
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
              style={{padding:'.7rem', border:'1px solid #e2e8f0', borderRadius:'8px',
                fontSize:'1rem', minHeight:'80px', resize:'vertical'}} />
            <button type="submit"
              style={{background:'#0f766e', color:'white', padding:'.8rem',
                border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600', fontSize:'1rem'}}>
              Create Department
            </button>
          </form>
        </div>
      )}

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px,1fr))', gap:'1.5rem'}}>
        {departments.map((dept, idx) => (
          <div key={dept.departmentId} style={{background:'#fff', borderRadius:'12px',
            padding:'1.5rem', boxShadow:'0 2px 8px rgba(0,0,0,.07)', textAlign:'center'}}>
            <div style={{fontSize:'2.5rem', marginBottom:'.5rem'}}>{icons[idx % icons.length]}</div>
            <h3 style={{color:'#134e4a', margin:'0 0 .5rem'}}>{dept.name}</h3>
            <p style={{color:'#64748b', fontSize:'.9rem', margin:0}}>{dept.description || 'No description'}</p>
            <div style={{marginTop:'.8rem', background:'#f0fdfa', borderRadius:'6px',
              padding:'.3rem .6rem', display:'inline-block', fontSize:'.8rem', color:'#0f766e', fontWeight:'600'}}>
              {dept.doctors?.length || 0} doctors
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
