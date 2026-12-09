// ReportCard: one report (reporter, target, reason, status, date).
import { titleCase } from '../../../../utils/format.js'
import ReportTargetLink from './ReportTargetLink.jsx'
import ReportActions from './ReportActions.jsx'

function ReportCard({ report, onAction }) {
  const date = new Date(report.createdAt).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  })

  return (
    <li className="rounded-[17px] bg-[#f5f0e6] p-4">
      <div className="flex justify-between text-base">
        <p>
          <span className="font-display font-bold">{report.reporterName}</span> reported{' '}
          <ReportTargetLink targetType={report.targetType} targetId={report.targetId} />
        </p>
        <p className="text-[#526044]">
          {titleCase(report.status.replace('_', ' '))} · {date}
        </p>
      </div>
      <p className="mt-2">{report.reason}</p>
      <ReportActions report={report} onAction={onAction} />
    </li>
  )
}

export default ReportCard