// SavedQuestRow: one bookmarked quest. The row opens the quest; the bookmark button removes it.
// The picture and the facts line are Dela Cruz's quest pieces, so it looks like the Home rows.
import { Link } from 'react-router'
import { Bookmark } from 'lucide-react'
import QuestPicture from '../../DelaCruz/quests/QuestPicture.jsx'
import QuestMeta from '../../DelaCruz/quests/QuestMeta.jsx'
import { statusLabel } from '../../../utils/format.js'

function SavedQuestRow({ quest, savedId, onRemove }) {
  // An open quest says who posted it; any other quest says it can't be taken any more.
  let line = 'Posted by ' + quest.posterName
  if (quest.status !== 'OPEN') {
    line = 'No longer open · ' + statusLabel(quest.status)
  }

  return (
    <li className="flex items-center gap-4 rounded-[17px] bg-[#f5f0e6] p-4">
      <Link to={'/quests/' + quest.id} className="flex min-w-0 flex-1 items-center gap-5 hover:opacity-80">
        <QuestPicture className="size-20 shrink-0" />
        <div className="min-w-0">
          <h3 className="font-display text-2xl font-bold text-[#1e3b2f]">{quest.title}</h3>
          <p className="mb-1 truncate text-base">{line}</p>
          <QuestMeta quest={quest} wrap />
        </div>
      </Link>
      <button
        type="button"
        onClick={() => onRemove(savedId)}
        aria-label={'Remove ' + quest.title + ' from saved quests'}
        className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-[#7f8c6a] text-[#1e3b2f] hover:bg-[#6d7a59]"
      >
        <Bookmark size={22} fill="currentColor" />
      </button>
    </li>
  )
}

export default SavedQuestRow