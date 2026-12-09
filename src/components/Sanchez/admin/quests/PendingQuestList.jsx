// PendingQuestList: one PendingQuestCard per quest in the chosen tab, oldest first.
import PendingQuestCard from './PendingQuestCard.jsx'

function PendingQuestList({ quests, emptyText, onApprove, onReject }) {
  if (quests.length === 0) {
    return <p className="rounded-[17px] bg-[#7f8c6a] p-5 text-lg">{emptyText}</p>
  }

  return (
    <ul className="flex flex-col gap-3 rounded-[17px] bg-[#7f8c6a] p-5">
      {quests.map((quest) => (
        <PendingQuestCard
          key={quest.id}
          quest={quest}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </ul>
  )
}

export default PendingQuestList