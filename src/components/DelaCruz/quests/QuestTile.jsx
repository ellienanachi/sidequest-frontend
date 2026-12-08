import { Banknote, Clock, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import QuestPicture from './QuestPicture.jsx'
import { monthDay, peso } from '../../../utils/format.js'

export default function QuestTile({ quest }) {
  return (
    <li>
      <Link to={'/quests/' + quest.id} className="group block">
        <QuestPicture className="aspect-square w-full group-hover:ring-4 group-hover:ring-[#1e3b2f]" />
        <h3 className="mt-2 truncate font-display text-xl font-bold text-[#1e3b2f]">{quest.title}</h3>
        <p className="flex flex-wrap gap-x-4 text-[15px]">
          <span className="flex items-center gap-1">
            <MapPin size={15} /> {quest.location || 'Anywhere'}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={15} /> Due {monthDay(quest.deadline)}
          </span>
        </p>
        <p className="flex items-center gap-1 text-[15px]">
          <Banknote size={15} /> {peso(quest.reward)}
        </p>
      </Link>
    </li>
  )
}