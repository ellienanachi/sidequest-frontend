import { Flag } from 'lucide-react'

export default function ReportQuestButton() {
  return (
    <button type="button" className="flex items-center gap-1 self-start text-[15px] text-[#8a2f2f] underline">
      <Flag size={14} /> Report this quest
    </button>
  )
}