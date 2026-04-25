import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * PatientProfile.jsx - patient views and updates their personal info.
 * Shows blood group, date of birth, address, emergency contact.
 */
export default function PatientProfile() {
  const { user } = useSelector(state => state.auth)
  const [profile, setProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})

  useEffect(() => {
    api.get('/patient/profile')
      .then(res => { setProfile(res.data); setForm(res.data) })
      .catch(() => toast.error('Failed to load profile'))
  }, [])

  const handleSave = async () => {
    try {
      await api.put('/patient/profile', form)
      toast.success('Profile updated!')
      setEditing(false)
      setProfile(form)
    } catch {
      toast.error('Update failed')
    }
  }

  if (!profile) return <p style={{padding:'2rem'}}>Loading profile...</p>

  return (
    <div style={{maxWidth:'600px', margin:'2rem auto', padding:'2rem',
      background:'#fff', borderRadius:'12px', boxShadow:'0 4px 12px rgba(0,0,0,.08)'}}>
      <h2 style={{color:'#0f766e', marginBottom:'1.5rem'}}>My Profile</h2>
      <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
        <div><strong>Name:</strong> {user?.name}</div>
        <div><strong>Email:</strong> {user?.email || '—'}</div>

        {editing ? (
          <>
            <input placeholder="Blood Group (e.g. O+)"
              value={form.bloodGroup || ''}
              onChange={e => setForm({...form, bloodGroup: e.target.value})}
              style={{padding:'.7rem', border:'1px solid #e2e8f0', borderRadius:'8px'}} />
            <input type="date" placeholder="Date of Birth"
              value={form.dateOfBirth || ''}
              onChange={e => setForm({...form, dateOfBirth: e.target.value})}
              style={{padding:'.7rem', border:'1px solid #e2e8f0', borderRadius:'8px'}} />
            <input placeholder="Address"
              value={form.address || ''}
              onChange={e => setForm({...form, address: e.target.value})}
              style={{padding:'.7rem', border:'1px solid #e2e8f0', borderRadius:'8px'}} />
            <input placeholder="Emergency Contact"
              value={form.emergencyContact || ''}
              onChange={e => setForm({...form, emergencyContact: e.target.value})}
              style={{padding:'.7rem', border:'1px solid #e2e8f0', borderRadius:'8px'}} />
            <div style={{display:'flex', gap:'1rem'}}>
              <button onClick={handleSave}
                style={{background:'#0f766e', color:'white', padding:'.7rem 1.5rem',
                  border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600'}}>
                Save
              </button>
              <button onClick={() => setEditing(false)}
                style={{background:'#e2e8f0', padding:'.7rem 1.5rem',
                  border:'none', borderRadius:'8px', cursor:'pointer'}}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <div><strong>Blood Group:</strong> {profile.bloodGroup || '—'}</div>
            <div><strong>Date of Birth:</strong> {profile.dateOfBirth || '—'}</div>
            <div><strong>Address:</strong> {profile.address || '—'}</div>
            <div><strong>Emergency Contact:</strong> {profile.emergencyContact || '—'}</div>
            <button onClick={() => setEditing(true)}
              style={{background:'#0f766e', color:'white', padding:'.7rem 1.5rem',
                border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'600',
                marginTop:'.5rem', width:'fit-content'}}>
              Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  )
}
