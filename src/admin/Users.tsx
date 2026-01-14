import { useEffect, useState } from 'react'
import { supabase } from '../libs/supabase'
import type { Profile } from '../types'

export default function Users() {
  const [users, setUsers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(false)

  async function loadUsers() {
    setLoading(true)
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, balance, is_admin') // important: include is_admin

    if (error) {
      console.error('Error loading users:', error.message)
    } else {
      setUsers(data || [])
    }
    setLoading(false)
  }

  async function updateBalance(userId: string, newBalance: number) {
    const { error } = await supabase
      .from('profiles')
      .update({ balance: newBalance })
      .eq('id', userId)

    if (error) {
      console.error('Error updating balance:', error.message)
    } else {
      loadUsers()
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  if (loading) return <p>Loading users...</p>

  return (
    <div>
      <h2>Users</h2>
      {users.map(user => (
        <div
          key={user.id}
          style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}
        >
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Balance:</strong>{' '}
            <input
              type="number"
              value={user.balance}
              onChange={e => {
                const updated = Number(e.target.value)
                setUsers(
                  users.map(u =>
                    u.id === user.id ? { ...u, balance: updated } : u
                  )
                )
              }}
              style={{ width: '80px' }}
            />
            <button
              onClick={() => updateBalance(user.id, user.balance)}
              style={{ marginLeft: '8px' }}
            >
              Save
            </button>
          </p>
          <p>
            <strong>Admin:</strong> {user.is_admin ? 'Yes' : 'No'}
          </p>
        </div>
      ))}
    </div>
  )
}
