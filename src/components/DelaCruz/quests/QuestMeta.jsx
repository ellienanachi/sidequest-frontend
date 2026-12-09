import { Banknote, Clock, MapPin } from 'lucide-react'
import { monthDay, peso } from '../../../utils/format.js'

export default function QuestMeta({ quest, wrap }) {
  return (
    <p className={'flex gap-x-4 gap-y-1 text-base text-[#1e3b2f] ' + (wrap ? 'flex-wrap' : '')}>
      <span className="flex items-center gap-1">
        <MapPin size={16} /> {quest.location || 'Anywhere'}
      </span>
      <span className="flex items-center gap-1">
        <Clock size={16} /> Due {monthDay(quest.deadline)}
      </span>
      <span className="flex items-center gap-1">
        <Banknote size={16} /> {peso(quest.reward)}
      </span>
    </p>
  )
}