// Users (static): every sample account with the buttons its status allows.
import { SAMPLE_USERS } from '../../../data/Daugdaug/users.js'
import FilterPills from '../../../components/Sanchez/admin/FilterPills.jsx'
import UserRow from '../../../components/Daugdaug/admin/UserRow.jsx'

const STATUSES = [
  { value: '', label: 'Everyone' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'PENDING', label: 'Waiting for approval' },
  { value: 'SUSPENDED', label: 'Suspended' },
  { value: 'BANNED', label: 'Banned' },
]

function Users() {
  return (
    <>
        <div className="flex flex-col gap-4">
        <div>
            <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Users</h1>
            <p className="text-lg">Approve new accounts, and suspend or ban students who break the guidelines.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
            <FilterPills label="Account status" options={STATUSES} value="" onChange={() => {}} />
            <input
            placeholder="Find by name or email"
            aria-label="Find by name or email"
            className="ml-auto rounded-full border-2 border-[#1e3b2f] bg-transparent px-4 py-1 text-base outline-none"
            />
        </div>
        <section className="rounded-[17px] bg-[#7f8c6a] p-4">
            <ul className="flex flex-col gap-2">
            {SAMPLE_USERS.map((user) => (
                <UserRow key={user.id} user={user} />
            ))}
            </ul>
        </section>
        </div>
    </>
  )
}

export default Users;