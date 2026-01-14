import { Navigate, Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../libs/supabase'

export default function RequireAdmin() {
  const [ready, setReady] = useState(false)
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    async function check() {
      const { data: sessionData } = await supabase.auth.getSession()

      if (!sessionData.session) {
        setReady(true)
        return
      }

      const userId = sessionData.session.user.id

      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', userId)
        .single()

      setAllowed(!!profile?.is_admin)
      setReady(true)
    }

    check()
  }, [])

  if (!ready) return null

  return allowed ? <Outlet /> : <Navigate to="/admin/login" />
}
