// UserRow: one account on the admin's Users page, with the buttons its status allows.
import { useState } from 'react'
import { Link } from 'react-router'
import { statusLabel } from '../../../utils/format.js'
import ReasonForm from '../../Sanchez/admin/ReasonForm.jsx'
import { DANGER, DARK, OUTLINE } from '../../Sanchez/admin/adminStyles.js'

const STATUS_COLORS = {
  ACTIVE: 'bg-[#e4e8d4]',
  PENDING: 'bg-[#c8b48a]',
  SUSPENDED: 'bg-[#f3dcd6] text-[#8a2f2f]',
  BANNED: 'bg-[#8a2f2f] text-[#fbf8f2]',
}

function UserRow({ user, onModerate }) {
  const [asking, setAsking] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(action, reason) {
    setBusy(true)
    setError('')
    try {
      await onModerate(action, reason)
      setAsking(null)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }
  
  const disapproved = user.verification && user.verification.status === 'DENIED'
  let buttons = null
  if (user.role === 'ADMIN') {
    buttons = <span className="text-sm">Admin</span>
  } else if (user.status === 'PENDING') {
    buttons = user.verification ? (
      <span className="flex flex-wrap items-center gap-2">
        {disapproved && <span className="text-sm text-[#8a2f2f]">Disapproved</span>}
        <button type="button" disabled={busy} onClick={() => run('approve')} className={DARK}>
          Approve
        </button>
        {!disapproved && (
          <button type="button" disabled={busy} onClick={() => run('disapprove')} className={OUTLINE}>
            Disapprove
          </button>
        )}
      </span>
    ) : (
      <span className="text-sm">Waiting</span>
    )
  } else if (!asking) {
    buttons = (
      <span className="flex flex-wrap gap-2">
        {user.status === 'ACTIVE' && (
          <button type="button" onClick={() => setAsking('suspend')} className={OUTLINE}>
            Suspend
          </button>
        )}
        {user.status !== 'BANNED' && (
          <button type="button" onClick={() => setAsking('ban')} className={DANGER}>
            Ban
          </button>
        )}
        {user.status !== 'ACTIVE' && (
          <button type="button" disabled={busy} onClick={() => run('reinstate')} className={DARK}>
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
            {asking && (
                <ReasonForm
                prompt={asking === 'ban' ? 'Why ban ' + user.fullName + '? Banning is permanent until reinstated.' : 'Why suspend ' + user.fullName + '?'}
                confirmText={asking === 'ban' ? 'Ban' : 'Suspend'}
                busy={busy}
                onCancel={() => setAsking(null)}
                onConfirm={(reason) => run(asking, reason)}
                />
            )}
            {error && <p className="mt-2 text-base text-[#8a2f2f]">{error}</p>}
        </li>
    </>
  )
}

export default UserRow;