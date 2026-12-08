import { Link } from 'react-router'
import QuestPicture from '../quests/QuestPicture.jsx'
import QuestMeta from '../quests/QuestMeta.jsx'

export default function QuestRow({ quest }) {
  return (
    <li>
      <Link
        to={'/quests/' + quest.id}
        className="flex items-center gap-6 rounded-[17px] bg-[#f5f0e6] p-4 hover:ring-2 hover:ring-[#1e3b2f]"
      >
        <QuestPicture className="size-24 shrink-0" />
        <div className="min-w-0">
          <h3 className="font-display text-2xl font-bold text-[#1e3b2f]">{quest.title}</h3>
          <p className="mb-2 truncate text-base">{quest.description}</p>
          <QuestMeta quest={quest} wrap />
        </div>
      </Link>
    </li>
  )
}
