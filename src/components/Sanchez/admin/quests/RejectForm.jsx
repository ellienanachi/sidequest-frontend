// RejectForm: the reason box (required, up to 250 characters) and Reject button.
import { useState } from 'react'

function RejectForm({ onReject }) {
  const [isOpen, setIsOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await onReject(reason.trim())
    } catch (err) {
      setError(err.message)
    }
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-[17px] border border-[#8f2d2d] px-5 py-2 text-base text-[#8f2d2d]"
      >
        Reject
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 w-full">
      <label className="block text-base font-semibold">
        Why are you rejecting it? The quest giver will see this.
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={250}
          rows={2}
          className="mt-1 block w-full rounded-[17px] border border-[#7f8c6a] bg-white p-2 font-normal"
        />
      </label>
      <p className="text-right text-sm text-[#526044]">{reason.length}/250</p>
      {error && <p className="text-base text-[#8f2d2d]">{error}</p>}
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-base">
          Cancel
        </button>
        <button
          type="submit"
          disabled={!reason.trim()}
          className="rounded-[17px] bg-[#8f2d2d] px-4 py-2 text-base font-semibold text-white disabled:opacity-40"
        >
          Reject quest
        </button>
      </div>
    </form>
  )
}

export default RejectForm