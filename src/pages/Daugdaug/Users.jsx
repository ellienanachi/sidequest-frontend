// Users (admin): every account. New accounts wait here for Approve or Disapprove;

import { useEffect, useState } from 'react'
import { CURRENT_USER_ID } from '../../currentUser.js'
import { getJson, postJson } from '../../utils/api.js'
import FilterPills from '../../../components/Sanchez/admin/FilterPills.jsx'
import UserRow from '../../components/Daugdaug/admin/UserRow.jsx'

function withVerification(users, checks) {
  return users.map((user) => {
    const mine = checks.filter((c) => c.userId === user.id)
    return { ...user, verification: mine.length > 0 ? mine[mine.length - 1] : null }
  })
}

const STATUSES = [
  { value: '', label: 'Everyone' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'PENDING', label: 'Waiting for approval' },
  { value: 'SUSPENDED', label: 'Suspended' },
  { value: 'BANNED', label: 'Banned' },
]

function Users() {
  const [status, setStatus] = useState('')
  // Remember which filter the list is for, so switching pills shows "Loading" until it arrives.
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
    const body = action === 'reinstate' ? { adminId: CURRENT_USER_ID } : { adminId: CURRENT_USER_ID, reason }
    const changed = await postJson('/admin/users/' + userId + '/' + action, body)
    update(userId, { status: changed.status })
  }

  const { users, error } = result
  const loading = result.status !== status
  const [search, setSearch] = useState('')

  const text = search.trim().toLowerCase()
  const shown = users.filter((u) => (u.fullName + ' ' + u.email).toLowerCase().includes(text))

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Users</h1>
        <p className="text-lg">Approve new accounts, and suspend or ban students who break the guidelines.</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <FilterPills label="Account status" options={STATUSES} value={status} onChange={setStatus} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Find by name or email"
          aria-label="Find by name or email"
          className="ml-auto rounded-full border-2 border-[#1e3b2f] bg-transparent px-4 py-1 text-base outline-none"
        />
      </div>
      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        {loading && <p className="text-lg text-[#f5f0e6]">Loading users...</p>}
        {error && <p className="text-lg text-[#8a2f2f]">{error}</p>}
        {!loading && !error && shown.length === 0 && (
          <p className="rounded-[17px] bg-[#f5f0e6] p-8 text-center text-lg">Nobody here.</p>
        )}
        <ul className="flex flex-col gap-2">
          {shown.map((user) => (
            <UserRow key={user.id} user={user} onModerate={(action, reason) => moderate(user.id, action, reason)} />
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Users