import { ChevronUp } from 'lucide-react'

export default function DescriptionBox({ text }) {
  return (
    <section className="overflow-hidden rounded-[17px] bg-[#7f8c6a]">
      <button type="button" className="flex w-full items-center gap-2 bg-[#1e3b2f] px-5 py-2.5 text-lg text-[#f5f0e6]">
        <ChevronUp size={20} />
        Description
      </button>
      <p className="px-5 py-4 text-lg whitespace-pre-line text-[#f5f0e6]">{text}</p>
    </section>
  )
}
