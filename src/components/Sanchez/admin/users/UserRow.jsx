// UserRow: one user (name, email, role, status) and their actions.
import { Link } from 'react-router'
import { titleCase } from '../../../../utils/format.js'
import ModerateForm from './ModerateForm.jsx'
import ReinstateButton from './ReinstateButton.jsx'

function UserRow({ user, onModerate, onReinstate }) {
  // Which buttons this user gets depends on their role and status (the backend's rules).
  let actions
  if (user.role === 'ADMIN') {
    actions = <span className="text-base text-[#526044]">Admin</span>
  } else if (user.status === 'PENDING') {
    actions = <span className="text-base text-[#526044]">Waiting for ID check</span>
  } else {
    actions = (
      <div className="flex flex-wrap items-start gap-2">
        {user.status !== 'ACTIVE' && (
          <ReinstateButton onReinstate={() => onReinstate(user.id)} />
        )}
        {user.status !== 'BANNED' && (
          <ModerateForm
            key={user.status}
            canSuspend={user.status === 'ACTIVE'}
            onModerate={(action, reason) => onModerate(user.id, action, reason)}
          />
        )}
      </div>
    )
  }

  return (
    <li className="flex flex-wrap items-start justify-between gap-3 rounded-[17px] bg-[#f5f0e6] p-4">
      <div>
        <p className="font-display text-xl font-bold">
          <Link to={'/profile/' + user.id} className="hover:underline">
            {user.fullName}
          </Link>
        </p>
        <p className="text-base text-[#526044]">
          {user.email}
        </p>
        <p className="mt-1 text-sm">
          {titleCase(user.role)} ·{' '}
          <span className={user.status === 'ACTIVE' ? 'text-[#1e3b2f]' : 'text-[#8f2d2d]'}>
            {titleCase(user.status)}
          </span>
        </p>
      </div>
      {actions}
    </li>
  )
}

export default UserRow