import { Link } from 'react-router'
import { DARK, OUTLINE } from './myQuestStyles.js'

export default function RequestList({ requests, busy, onAccept, onDecline }) {
  return (
    <ul className="mt-3 flex flex-col gap-2 border-t border-[#ddd6c3] pt-3">
      {requests.map((request) => (
        <li key={request.id} className="flex flex-wrap items-center justify-between gap-2">
          <span>
            <Link to={'/profile/' + request.adventurerId} className="font-bold underline">
              {request.adventurer.fullName}
            </Link>{' '}
            wants to do it
            {request.adventurer.averageRating !== null && ' · ★ ' + request.adventurer.averageRating.toFixed(1)}
          </span>
          <span className="flex gap-2">
            <button type="button" disabled={busy} onClick={() => onAccept(request)} className={DARK}>
              Accept
            </button>
            <button type="button" disabled={busy} onClick={() => onDecline(request)} className={OUTLINE}>
              Decline
            </button>
          </span>
        </li>
      ))}
    </ul>
  )
}
