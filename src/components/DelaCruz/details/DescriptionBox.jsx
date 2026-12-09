import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function DescriptionBox({ text }) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <section className="overflow-hidden rounded-[17px] bg-[#7f8c6a]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-2 bg-[#1e3b2f] px-5 py-2.5 text-lg text-[#f5f0e6]"
      >
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        Description
      </button>
      {isOpen && <p className="px-5 py-4 text-lg whitespace-pre-line text-[#f5f0e6]">{text}</p>}
    </section>
  )
}