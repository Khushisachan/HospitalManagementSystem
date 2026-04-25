import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import api from '../../../api/axios'

/**
 * MedicalHistory.jsx - patient views all their medical records.
 * Shows lab tests, X-rays, diagnoses uploaded by doctor or admin.
 */
export default function MedicalHistory() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/patient/medical-records')
      .then(res => setRecords(res.data))
      .catch(() => toast.error('Failed to load records'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p style={{padding:'2rem'}}>Loading records...</p>

  return (
    <div style={{padding:'2rem', maxWidth:'800px', margin:'0 auto'}}>
      <h2 style={{color:'#0f766e', marginBottom:'1.5rem'}}>Medical History</h2>
      {records.length === 0 ? (
        <div style={{background:'#f0fdfa', border:'1px solid #99f6e4',
          borderRadius:'12px', padding:'2rem', textAlign:'center', color:'#0f766e'}}>
          No medical records found. Records added by your doctor will appear here.
        </div>
      ) : (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          {records.map(rec => (
            <div key={rec.recordId} style={{background:'#fff', borderRadius:'12px',
              padding:'1.5rem', boxShadow:'0 2px 8px rgba(0,0,0,.07)',
              borderLeft:'4px solid #0f766e'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h3 style={{color:'#134e4a', margin:0}}>{rec.recordType}</h3>
                <span style={{color:'#64748b', fontSize:'.85rem'}}>{rec.recordDate}</span>
              </div>
              <p style={{marginTop:'.5rem', color:'#334155'}}>{rec.description}</p>
              {rec.fileUrl && (
                <a href={rec.fileUrl} target="_blank" rel="noreferrer"
                  style={{color:'#0f766e', fontSize:'.9rem'}}>
                  📎 View Report
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
