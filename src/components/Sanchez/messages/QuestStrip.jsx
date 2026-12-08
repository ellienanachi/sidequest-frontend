// QuestStrip: the quest this chat is about, shown at the top of the chat.
import { peso, titleCase } from '../../../utils/format.js'

function QuestStrip({ conversation }) {
  const deadline = new Date(conversation.questDeadline).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="rounded-[17px] bg-[#fbf8f2] px-4 py-2.5">
      <p className="font-display text-xl font-bold">{conversation.questTitle}</p>
      <div className="flex items-center justify-between gap-3">
        <p>
          {conversation.questLocation} · Due {deadline} · {peso(conversation.questReward)}
        </p>
        <span className="rounded-xl bg-[#c8b48a] px-4 text-[15px]">
          {titleCase(conversation.questStatus.replace('_', ' '))}
        </span>
      </div>
    </div>
  )
}

export default QuestStrip