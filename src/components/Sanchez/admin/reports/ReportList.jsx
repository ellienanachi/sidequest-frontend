// ReportList: one ReportCard per report, oldest first.
import ReportCard from './ReportCard.jsx'

function ReportList({ reports, onAction }) {
  if (reports.length === 0) {
    return <p className="rounded-[17px] bg-[#7f8c6a] p-5 text-lg">No reports here.</p>
  }

  return (
    <ul className="flex flex-col gap-3 rounded-[17px] bg-[#7f8c6a] p-5">
      {reports.map((report) => (
        <ReportCard key={report.id} report={report} onAction={onAction} />
      ))}
    </ul>
  )
}

export default ReportList