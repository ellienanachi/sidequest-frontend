import { Bookmark, Star } from 'lucide-react'

export default function QuestActions() {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        className="flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-[#1e3b2f] px-5 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143]"
      >
        <Star size={20} />
        Request Listing
      </button>
      <button
        type="button"
        aria-label="Save for later"
        className="grid w-14 place-items-center rounded-[12px] bg-[#7f8c6a] text-[#1e3b2f] hover:bg-[#6d7a59]"
      >
        <Bookmark size={22} />
      </button>
    </div>
  )
}