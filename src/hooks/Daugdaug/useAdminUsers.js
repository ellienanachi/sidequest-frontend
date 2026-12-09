// useAdminUsers: every account (or one status), approving new ones, and suspending, banning or reinstating (sample data for now).
import { useState } from 'react'
import { SAMPLE_USERS } from '../../data/Daugdaug/users.js'

const NEXT_STATUS = { suspend: 'SUSPENDED', ban: 'BANNED', reinstate: 'ACTIVE', approve: 'ACTIVE', disapprove: 'PENDING' }
const NEXT_CHECK = { approve: 'APPROVED', disapprove: 'DENIED' }

function useAdminUsers(status) {
  const [users, setUsers] = useState(SAMPLE_USERS)

  async function moderate(userId, action, reason) {
    setUsers((current) =>
      current.map((u) => {
        if (u.id !== userId) return u
        const changed = { ...u, status: NEXT_STATUS[action] }
        if (NEXT_CHECK[action]) changed.verification = { ...u.verification, status: NEXT_CHECK[action] }
        return changed
      })
    )
  }

  const sorted = [...users].sort((a, b) => a.fullName.localeCompare(b.fullName))
  return { users: sorted.filter((u) => !status || u.status === status), loading: false, error: '', moderate }
}

export default useAdminUsers;