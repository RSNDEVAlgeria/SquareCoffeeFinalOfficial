// src/admin/Dashboard.tsx
import { useNavigate } from 'react-router-dom'
import { supabase } from '../libs/supabase'

export default function AdminDashboard() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome, admin!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
