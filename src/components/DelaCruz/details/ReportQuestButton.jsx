import { useState } from 'react'
import { Flag } from 'lucide-react'

export default function ReportQuestButton({ onReport }) {
  const [isOpen, setIsOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [notice, setNotice] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await onReport(reason.trim())
      setNotice('Report sent. An admin will look at it.')
      setReason('')
      setIsOpen(false)
    } catch (err) {
      setNotice(err.message)
    }
  }

  if (!isOpen) {
    return (
      <div className="flex items-center gap-3 text-[15px]">
        <button type="button" onClick={() => setIsOpen(true)} className="flex items-center gap-1 text-[#8a2f2f] underline">
          <Flag size={14} /> Report this quest
        </button>
        {notice && <span>{notice}</span>}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[17px] bg-[#ddd6c3] p-4">
      <label className="block text-lg">
        What’s wrong with this quest?
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={1000}
          rows={3}
          placeholder="e.g. It asks for answers to a graded exam"
          className="mt-1 block w-full rounded-[12px] bg-[#fbf8f2] p-3 text-lg outline-none"
        />
      </label>
      {notice && <p className="mt-2 text-base text-[#8a2f2f]">{notice}</p>}
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" onClick={() => setIsOpen(false)} className="rounded-[12px] bg-[#fbf8f2] px-4 py-2 text-lg">
          Cancel
        </button>
        <button type="submit" disabled={!reason.trim()} className="rounded-[12px] bg-[#8a2f2f] px-4 py-2 text-lg text-[#fbf8f2] disabled:opacity-40">
          Send report
        </button>
      </div>
    </form>
  )
}