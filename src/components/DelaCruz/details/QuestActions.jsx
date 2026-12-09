import { useState } from 'react'
import { Link } from 'react-router'
import { Bookmark, Star } from 'lucide-react'
import { energyForSize } from '../../../utils/lookups.js'

const BIG = 'flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-[#1e3b2f] px-5 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143] disabled:opacity-50'
const SMALL = 'rounded-[12px] border-2 border-[#1e3b2f] px-4 py-2 text-base hover:bg-[#ddd6c3] disabled:opacity-50'

const REQUEST_TEXT = {
  requested: 'You asked for this quest. Waiting for the quest giver to accept.',
  accepted: 'The quest giver accepted you! They pay the reward into escrow next.',
  in_progress: 'The reward is in escrow. Do the quest!',
  completed: 'You finished this quest.',
  rejected: 'The quest giver picked someone else this time.',
  cancelled: 'This request was cancelled.',
}

function OwnQuestActions({ quest, waitingRequests, onCancel, onRepost }) {
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const canChange = quest.status === 'PENDING' || quest.status === 'OPEN'
  const canRepost = quest.status === 'COMPLETED' || quest.status === 'EXPIRED'

  // Busy (buttons off), try it, show the error if it fails, not busy again.
  async function handleCancel() {
    setBusy(true)
    setError('')
    try {
      await onCancel()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleRepost() {
    setBusy(true)
    setError('')
    try {
      await onRepost()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    <div className="flex flex-col gap-3 rounded-[17px] bg-[#ddd6c3] p-4 text-base">
      <p className="font-bold">This is your quest.</p>
      {quest.status === 'PENDING' && <p>An admin is checking it. It goes on the Quest Board once it’s approved.</p>}
      {quest.status === 'REJECTED' && <p>An admin rejected it. See why in your Notifications.</p>}
      {waitingRequests > 0 && (
        <p>
          {waitingRequests} {waitingRequests === 1 ? 'person wants' : 'people want'} to do it. Pick one in My Quests.
        </p>
      )}
      {canChange && !confirming && (
        <div className="flex flex-wrap gap-2">
          <Link to={'/new-quest?edit=' + quest.id} className={SMALL}>
            Edit
          </Link>
          <button type="button" onClick={() => setConfirming(true)} className={SMALL}>
            Cancel quest
          </button>
        </div>
      )}
      {confirming && (
        <div className="flex flex-wrap items-center gap-2">
          <span>Cancel it? The posting energy isn’t refunded.</span>
          <button type="button" disabled={busy} onClick={handleCancel} className="rounded-[12px] bg-[#8a2f2f] px-4 py-2 text-[#fbf8f2]">
            Yes, cancel
          </button>
          <button type="button" onClick={() => setConfirming(false)} className={SMALL}>
            Keep it
          </button>
        </div>
      )}
      {canRepost && (
        <button type="button" disabled={busy} onClick={handleRepost} className={BIG}>
          Repost this quest ({energyForSize(quest.size)} energy)
        </button>
      )}
      {error && <p className="text-[#8a2f2f]">{error}</p>}
    </div>
  )
}

export default function QuestActions({ quest, me, isMine, isSaved, isTaken, myRequest, waitingRequests, onRequest, onToggleSave, onCancel, onRepost }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleRequest() {
    setBusy(true)
    setError('')
    try {
      await onRequest()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleToggleSave() {
    setBusy(true)
    setError('')
    try {
      await onToggleSave()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  // Your own quest gets different buttons: Edit, Cancel and Repost.
  if (isMine) {
    return <OwnQuestActions quest={quest} waitingRequests={waitingRequests} onCancel={onCancel} onRepost={onRepost} />
  }

  const canRequest = quest.status === 'OPEN' && !myRequest && !isTaken && me.status === 'ACTIVE'
  // The line under the buttons: where your request is, or why you can't ask.
  let note = ''
  if (myRequest) {
    note = REQUEST_TEXT[myRequest.status]
  } else if (isTaken) {
    note = 'Someone is already doing this quest.'
  } else if (me.status !== 'ACTIVE') {
    note = 'Your account is ' + me.status.toLowerCase() + '.'
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-3">
        <button type="button" disabled={busy || !canRequest} onClick={handleRequest} className={BIG}>
          <Star size={20} />
          {busy ? 'Requesting...' : 'Request Listing'}
        </button>
        <button
          type="button"
          onClick={handleToggleSave}
          aria-label={isSaved ? 'Remove from saved quests' : 'Save for later'}
          aria-pressed={isSaved}
          className="grid w-14 place-items-center rounded-[12px] bg-[#7f8c6a] text-[#1e3b2f] hover:bg-[#6d7a59]"
        >
          <Bookmark size={22} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      {note && <p className="text-base">{note}</p>}
      {error && <p className="text-base text-[#8a2f2f]">{error}</p>}
    </div>
  )
}