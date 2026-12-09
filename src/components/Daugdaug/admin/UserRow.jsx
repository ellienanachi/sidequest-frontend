// UserRow (static): one account with the buttons its status allows.
import { Link } from 'react-router'
import { statusLabel } from '../../../utils/format.js'
import { DANGER, DARK, OUTLINE } from '../../Sanchez/admin/adminStyles.js'

const STATUS_COLORS = {
  ACTIVE: 'bg-[#e4e8d4]',
  PENDING: 'bg-[#c8b48a]',
  SUSPENDED: 'bg-[#f3dcd6] text-[#8a2f2f]',
  BANNED: 'bg-[#8a2f2f] text-[#fbf8f2]',
}

function UserRow({ user }) {
  // is approved or disapproved instead of suspended.
  let buttons
  if (user.role === 'ADMIN') {
    buttons = <span className="text-sm">Admin</span>
  } else if (user.status === 'PENDING') {
    buttons = (
      <span className="flex flex-wrap gap-2">
        <button type="button" className={DARK}>
          Approve
        </button>
        <button type="button" className={OUTLINE}>
          Disapprove
        </button>
      </span>
    )
  } else {
    buttons = (
      <span className="flex flex-wrap gap-2">
        {user.status === 'ACTIVE' && (
          <button type="button" className={OUTLINE}>
            Suspend
          </button>
        )}
        {user.status !== 'BANNED' && (
          <button type="button" className={DANGER}>
            Ban
          </button>
        )}
        {user.status !== 'ACTIVE' && (
          <button type="button" className={DARK}>
            Reinstate
          </button>
        )}
      </span>
    )
  }

  return (
    <>
        <li className="rounded-[17px] bg-[#f5f0e6] px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2">
                <Link to={'/profile/' + user.id} className="font-display text-xl font-bold text-[#1e3b2f] hover:underline">
                {user.fullName}
                </Link>
                <span className={'rounded-full px-3 py-0.5 text-xs ' + (STATUS_COLORS[user.status] || 'bg-[#ddd6c3]')}>
                {statusLabel(user.status)}
                </span>
            </p>
            <p className="truncate text-sm">{user.email}</p>
            </div>
            {buttons}
        </div>
        </li>
    </>
  )
}

export default UserRow;