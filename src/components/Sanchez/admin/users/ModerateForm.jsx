// ModerateForm: Suspend or Ban with a reason (required, up to 250 characters).
import { useState } from 'react'

function ModerateForm({ canSuspend, onModerate }) {
  const [isOpen, setIsOpen] = useState(false)
  const [action, setAction] = useState('suspend')
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await onModerate(action, reason.trim())
      // It worked: close the form and empty it for next time.
      setIsOpen(false)
      setReason('')
    } catch (err) {
      setError(err.message)
    }
  }

  // Open the form. A suspended user can only be banned, so start on the choice they can have.
  function handleOpen() {
    if (canSuspend) {
      setAction('suspend')
    } else {
      setAction('ban')
    }
    setError('')
    setIsOpen(true)
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={handleOpen}
        className="rounded-[17px] border border-[#8f2d2d] px-4 py-1 text-base text-[#8f2d2d]"
      >
        {canSuspend ? 'Suspend or ban' : 'Ban'}
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 w-full rounded-[17px] bg-white p-3">
      <div className="flex gap-4 text-base">
        {canSuspend && (
          <label>
            <input
              type="radio"
              checked={action === 'suspend'}
              onChange={() => setAction('suspend')}
            />{' '}
            Suspend
          </label>
        )}
        <label>
          <input type="radio" checked={action === 'ban'} onChange={() => setAction('ban')} /> Ban
        </label>
      </div>
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        maxLength={250}
        rows={2}
        placeholder="Reason (required)"
        className="mt-2 block w-full rounded-[17px] border border-[#7f8c6a] p-2 text-base"
      />
      <p className="text-right text-sm text-[#526044]">{reason.length}/250</p>
      {error && <p className="text-base text-[#8f2d2d]">{error}</p>}
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-1 text-base">
          Cancel
        </button>
        <button
          type="submit"
          disabled={!reason.trim()}
          className="rounded-[17px] bg-[#8f2d2d] px-4 py-1 text-base font-semibold text-white disabled:opacity-40"
        >
          {action === 'suspend' ? 'Suspend' : 'Ban'}
        </button>
      </div>
    </form>
  )
}

export default ModerateForm