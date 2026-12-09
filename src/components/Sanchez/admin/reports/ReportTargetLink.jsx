// ReportTargetLink: turns targetType and targetId into a link (USER opens Profile, QUEST opens the quest).
import { Link } from 'react-router'

function ReportTargetLink({ targetType, targetId }) {
  if (targetType === 'USER') {
    return (
      <Link to={'/profile/' + targetId} className="text-[#1e3b2f] underline">
        User #{targetId}
      </Link>
    )
  }
  if (targetType === 'QUEST') {
    return (
      <Link to={'/quests/' + targetId} className="text-[#1e3b2f] underline">
        Quest #{targetId}
      </Link>
    )
  }
  return <span>a dispute (acceptance #{targetId})</span>
}

export default ReportTargetLink
