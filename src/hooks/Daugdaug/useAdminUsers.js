// useAdminUsers: every account, A to Z (or one status), and what the admin can do to each.

import { useEffect, useState } from 'react'
import { getJson, postJson } from '../../utils/api.js'

// The backend only activates a new account through its verification record, so we attach it
// to each user (the newest one, if there were several).
function withVerification(users, checks) {
  return users.map((user) => {
    const mine = checks.filter((c) => c.userId === user.id)
    return { ...user, verification: mine.length > 0 ? mine[mine.length - 1] : null }
  })
}

function useAdminUsers(status, adminId) {
  const [result, setResult] = useState({ status: undefined, users: [], error: '' })

  useEffect(() => {
    let ignore = false

    async function loadUsers() {
      try {
        const [users, checks] = await Promise.all([
          getJson('/admin/users' + (status ? '?status=' + status : '')),
          getJson('/verifications'),
        ])
        if (!ignore) setResult({ status, users: withVerification(users, checks), error: '' })
      } catch (err) {
        if (!ignore) setResult({ status, users: [], error: err.message })
      }
    }

    loadUsers()
    return () => {
      ignore = true
    }
  }, [status])

  // Changes one user in the list. On a filtered list, someone whose status changed leaves it.
  function update(userId, changes) {
    setResult((old) => ({
      ...old,
      users: old.users
        .map((u) => (u.id === userId ? { ...u, ...changes } : u))
        .filter((u) => !old.status || u.status === old.status),
    }))
  }

  // action: 'approve' or 'disapprove' if new accounts, then 'suspend', 'ban' or 'reinstate' for older accounts yiz.
  async function moderate(userId, action, reason) {
    if (action === 'approve' || action === 'disapprove') {
      const user = result.users.find((u) => u.id === userId)
      const path = action === 'approve' ? '/approve' : '/reject'
      const answer = await postJson('/verifications/' + user.verification.id + path)
      update(userId, {
        status: action === 'approve' ? 'ACTIVE' : 'PENDING',
        verification: { ...user.verification, status: answer.status },
      })
      return
    }
    const body = action === 'reinstate' ? { adminId } : { adminId, reason }
    const changed = await postJson('/admin/users/' + userId + '/' + action, body)
    update(userId, { status: changed.status })
  }

  return { users: result.users, loading: result.status !== status, error: result.error, moderate }
}

export default useAdminUsers