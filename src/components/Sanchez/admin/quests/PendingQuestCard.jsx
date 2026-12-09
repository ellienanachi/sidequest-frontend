// PendingQuestCard: one quest (title, poster, reward, size, location, deadline), with approve and reject while it waits.
import { peso, titleCase } from '../../../../utils/format.js'
import ApproveButton from './ApproveButton.jsx'
import RejectForm from './RejectForm.jsx'

function PendingQuestCard({ quest, onApprove, onReject }) {
  const deadline = new Date(quest.deadline).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <li className="rounded-[17px] bg-[#f5f0e6] p-4">
      <div className="flex justify-between">
        <div>
          <p className="font-display text-xl font-bold">{quest.title}</p>
          <p className="text-base text-[#526044]">
            by {quest.posterName} · {quest.categoryName}
            {quest.repostedFromId && ' · Repost'}
          </p>
        </div>
        <p className="font-display text-xl">{peso(quest.reward)}</p>
      </div>

      <p className="mt-2">{quest.description}</p>
      <p className="mt-2 text-base text-[#526044]">
        {titleCase(quest.size)} · {quest.location} · Due {deadline}
      </p>

      {/* Only a waiting quest can be approved or rejected. */}
      {quest.status === 'PENDING' && (
        <div className="mt-3 flex flex-wrap items-start gap-2">
          <ApproveButton onApprove={() => onApprove(quest.id)} />
          <RejectForm onReject={(reason) => onReject(quest.id, reason)} />
        </div>
      )}
    </li>
  )
}

export default PendingQuestCard