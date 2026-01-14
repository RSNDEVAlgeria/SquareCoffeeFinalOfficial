// src/components/AdminRoute.tsx
import { useEffect, useState, type JSX } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../libs/supabase'

type AdminRouteProps = {
  children: JSX.Element
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    async function checkAdmin() {
      setLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .maybeSingle()

      if (profile?.is_admin) setIsAdmin(true)
      else setIsAdmin(false)

      setLoading(false)
    }

    checkAdmin()
  }, [])

  if (loading) return <p>Loading...</p>
  return isAdmin ? children : <Navigate to="/admin/login" replace />
}
