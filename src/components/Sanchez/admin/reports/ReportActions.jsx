// ReportActions: the Review, Resolve and Dismiss buttons for one report.
import { useState } from 'react'

function ReportActions({ report, onAction }) {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  // Resolved and dismissed reports are finished: nothing left to do.
  if (report.status === 'RESOLVED' || report.status === 'DISMISSED') return null

  async function handleClick(action) {
    setSending(true)
    setError('')
    try {
      await onAction(report.id, action)
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        {report.status === 'OPEN' && (
          <button
            type="button"
            disabled={sending}
            onClick={() => handleClick('review')}
            className="rounded-[17px] border border-[#1e3b2f] px-4 py-1 text-base disabled:opacity-40"
          >
            Start review
          </button>
        )}
        <button
          type="button"
          disabled={sending}
          onClick={() => handleClick('resolve')}
          className="rounded-[17px] bg-[#1e3b2f] px-4 py-1 text-base text-[#f5f0e6] disabled:opacity-40"
        >
          Resolve
        </button>
        <button
          type="button"
          disabled={sending}
          onClick={() => handleClick('dismiss')}
          className="rounded-[17px] px-4 py-1 text-base text-[#8f2d2d] disabled:opacity-40"
        >
          Dismiss
        </button>
      </div>
      {error && <p className="mt-2 text-base text-[#8f2d2d]">{error}</p>}
    </div>
  )
}

export default ReportActions