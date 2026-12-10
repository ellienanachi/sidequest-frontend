// UserRow: one user (name, email, role, status) and their actions.
import { Link } from 'react-router'
import { titleCase } from '../../../utils/format.js'
import ModerateForm from './ModerateForm.jsx'
import ReinstateButton from './ReinstateButton.jsx'
import AccountReview from './AccountReview.jsx'

function UserRow({ user, verification, onModerate, onReinstate, onApprove, onDisapprove }) {
  // Which buttons this user gets depends on their role and status (the backend's rules).
  let actions
  if (user.role === 'ADMIN') {
    actions = <span className="text-base text-[#526044]">Admin</span>
  } else if (user.status === 'PENDING' && verification) {
    // A new account whose ID check waits for an admin.
    actions = (
      <AccountReview
        onApprove={() => onApprove(verification.id)}
        onDisapprove={() => onDisapprove(verification.id)}
      />
    )
  } else if (user.status === 'PENDING') {
    // Disapproved: the student has to send a new ID photo first.
    actions = <span className="text-base text-[#526044]">Disapproved · waiting for a new ID photo</span>
  } else {
    actions = (
      <div className="flex flex-wrap items-start gap-2">
        {user.status !== 'ACTIVE' && (
          <ReinstateButton onReinstate={() => onReinstate(user.id)} />
        )}
        {user.status !== 'BANNED' && (
          <ModerateForm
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
