// Admin Users page (Daugdaug): fetches GET /api/admin/users and sends suspend, ban or reinstate.
// The backend knows which admin is logged in, so we never send an admin id.
import { useEffect, useState } from 'react'
import { getJson, postJson } from '../../utils/api.js'
import UserStatusFilter from '../../components/Daugdaug/admin/UserStatusFilter.jsx'
import UserList from '../../components/Daugdaug/admin/UserList.jsx'

function AdminUsers() {
  const [status, setStatus] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadUsers() {
      // Everyone, or only one status, e.g. /admin/users?status=BANNED
      let path = '/admin/users'
      if (status) {
        path = '/admin/users?status=' + status
      }
      try {
        const data = await getJson(path)
        if (!ignore) setUsers(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadUsers()
    return () => {
      ignore = true
    }
  }, [status])

  function handleStatusChange(newStatus) {
    if (newStatus === status) {
      return
    }
    setStatus(newStatus)
    setLoading(true)
    setError('')
  }

  // Put the changed user back in the list. If a filter is on and they no longer match it, drop them.
  function replaceUser(updated) {
    if (status && updated.status !== status) {
      setUsers(users.filter((user) => user.id !== updated.id))
    } else {
      setUsers(users.map((user) => (user.id === updated.id ? updated : user)))
    }
  }

  // action is 'suspend' or 'ban'.
  async function handleModerate(userId, action, reason) {
    const updated = await postJson('/admin/users/' + userId + '/' + action, {
      reason: reason,
    })
    replaceUser(updated)
  }

  async function handleReinstate(userId) {
    const updated = await postJson('/admin/users/' + userId + '/reinstate')
    replaceUser(updated)
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-4xl">Users</h1>
        <UserStatusFilter status={status} onChange={handleStatusChange} />
      </div>
      {loading && <p className="text-base text-[#526044]">Loading users...</p>}
      {error && <p className="text-base text-[#8f2d2d]">{error}</p>}
      {!loading && !error && (
        <UserList users={users} onModerate={handleModerate} onReinstate={handleReinstate} />
      )}
    </div>
  )
}

export default AdminUsers
