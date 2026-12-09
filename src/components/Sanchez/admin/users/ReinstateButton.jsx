// ReinstateButton: sets a SUSPENDED or BANNED user back to ACTIVE.
import { useState } from 'react'

function ReinstateButton({ onReinstate }) {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  async function handleClick() {
    setSending(true)
    setError('')
    try {
      await onReinstate()
    } catch (err) {
      setError(err.message)
    }
    setSending(false)
  }

  return (
    <div>
      <button
        type="button"
        disabled={sending}
        onClick={handleClick}
        className="rounded-[17px] border border-[#1e3b2f] px-4 py-1 text-base disabled:opacity-40"
      >
        Reinstate
      </button>
      {error && <p className="mt-1 text-base text-[#8f2d2d]">{error}</p>}
    </div>
  )
}

export default ReinstateButton