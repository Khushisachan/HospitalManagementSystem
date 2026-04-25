import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../../../api/axios'

/**
 * AdminDashboard.jsx - analytics and stats for hospital admin.
 * Uses Recharts for bar chart visualization.
 * Shows: total patients, doctors, appointments, today's appointments.
 */
export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/admin/analytics').then(res => setStats(res.data))
  }, [])

  if (!stats) return <p>Loading dashboard...</p>

  const chartData = [
    { name: 'Patients', value: stats.totalPatients },
    { name: 'Doctors', value: stats.totalDoctors },
    { name: 'Appointments', value: stats.totalAppointments },
    { name: "Today's", value: stats.todayAppointments },
  ]

  return (
    <div className="admin-dashboard">
      <h2>Hospital Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card blue">
          <h3>{stats.totalPatients}</h3><p>Total Patients</p>
        </div>
        <div className="stat-card green">
          <h3>{stats.totalDoctors}</h3><p>Total Doctors</p>
        </div>
        <div className="stat-card orange">
          <h3>{stats.totalAppointments}</h3><p>Total Appointments</p>
        </div>
        <div className="stat-card purple">
          <h3>{stats.todayAppointments}</h3><p>Today's Appointments</p>
        </div>
      </div>

      <div className="chart-section">
        <h3>Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#4f46e5" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
