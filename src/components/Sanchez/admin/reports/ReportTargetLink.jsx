// ReportTargetLink: turns targetType and targetId into a name or link (USER opens Profile).
import { Link } from 'react-router'

function ReportTargetLink({ targetType, targetId }) {
  if (targetType === 'USER') {
    return (
      <Link to={'/profile/' + targetId} className="text-[#1e3b2f] underline">
        User #{targetId}
      </Link>
    )
  }
  if (targetType === 'QUEST') return <span>Quest #{targetId}</span>
  return <span>a dispute (acceptance #{targetId})</span>
}

export default ReportTargetLink