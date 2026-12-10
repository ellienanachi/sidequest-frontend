// AccountReview: Approve or Disapprove a new account that is waiting for its ID check.
import { useState } from 'react'

function AccountReview({ onApprove, onDisapprove }) {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  async function handleApprove() {
    setSending(true)
    setError('')
    try {
      await onApprove()
    } catch (err) {
      setError(err.message)
    }
    setSending(false)
  }

  async function handleDisapprove() {
    setSending(true)
    setError('')
    try {
      await onDisapprove()
    } catch (err) {
      setError(err.message)
    }
    setSending(false)
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={sending}
          onClick={handleApprove}
          className="rounded-[17px] bg-[#1e3b2f] px-4 py-1 text-base text-[#f5f0e6] disabled:opacity-40"
        >
          Approve
        </button>
        <button
          type="button"
          disabled={sending}
          onClick={handleDisapprove}
          className="rounded-[17px] border border-[#8f2d2d] px-4 py-1 text-base text-[#8f2d2d] disabled:opacity-40"
        >
          Disapprove
        </button>
      </div>
      {error && <p className="mt-1 text-base text-[#8f2d2d]">{error}</p>}
    </div>
  )
}

export default AccountReview
