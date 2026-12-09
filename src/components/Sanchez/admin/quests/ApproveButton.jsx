// ApproveButton: approves one pending quest.
import { useState } from 'react'

function ApproveButton({ onApprove }) {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  async function handleClick() {
    setSending(true)
    setError('')
    try {
      await onApprove()
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={sending}
        onClick={handleClick}
        className="rounded-[17px] bg-[#1e3b2f] px-5 py-2 text-base font-semibold text-[#f5f0e6] disabled:opacity-40"
      >
        {sending ? 'Approving...' : 'Approve'}
      </button>
      {error && <p className="mt-2 text-base text-[#8f2d2d]">{error}</p>}
    </div>
  )
}

export default ApproveButton