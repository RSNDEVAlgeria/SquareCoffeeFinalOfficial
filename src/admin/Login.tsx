// src/admin/Login.tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../libs/supabase'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setErrorMsg('')
    setLoading(true)

    try {
      const { data: loginData, error: loginError } =
        await supabase.auth.signInWithPassword({ email, password })

      if (loginError || !loginData.user) {
        setErrorMsg('Wrong credentials')
        setLoading(false)
        return
      }

      const userId = loginData.user.id
      const sessionCheck = supabase.auth.getUser()
      const currentUser = (await sessionCheck).data.user
      if (!currentUser || currentUser.id !== userId) {
        setErrorMsg('Wrong credentials')
        setLoading(false)
        return
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', userId)
        .maybeSingle()

      if (profileError || !profile || !profile.is_admin) {
        setErrorMsg('Admin only')
        setLoading(false)
        return
      }

      navigate('/admin/dashboard')
    } catch {
      setErrorMsg('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Admin Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
      />
      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          display: 'block',
          width: '100%',
          padding: 10,
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        {loading ? 'Logging in...' : 'Login'}
      </button>
      {errorMsg && <p style={{ color: 'red', marginTop: 10 }}>{errorMsg}</p>}
    </div>
  )
}
