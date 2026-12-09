import { useState } from 'react'
import StarRating from '../../Sanchez/StarRating.jsx'
import { DARK, OUTLINE } from './myQuestStyles.js'

export default function ReviewForm({ name, busy, onSend, onCancel }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSend(rating, comment)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2 border-t border-[#ddd6c3] pt-3">
      <p className="flex items-center gap-3 text-base">
        How was {name}? <StarRating rating={rating} onChange={setRating} size={24} />
      </p>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        maxLength={1000}
        rows={2}
        placeholder="A few words for their profile (optional)"
        className="rounded-[12px] bg-[#fbf8f2] p-3 text-base outline-none focus:ring-2 focus:ring-[#1e3b2f]"
      />
      <span className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={OUTLINE}>
          Cancel
        </button>
        <button type="submit" disabled={busy || rating === 0} className={DARK}>
          Send review
        </button>
      </span>
    </form>
  )
}