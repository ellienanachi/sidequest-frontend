// ReportStatusTabs: OPEN, UNDER_REVIEW, RESOLVED and DISMISSED tabs.
import { titleCase } from '../../../../utils/format.js'

const STATUSES = ['OPEN', 'UNDER_REVIEW', 'RESOLVED', 'DISMISSED']

function ReportStatusTabs({ status, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {STATUSES.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={
            tab === status
              ? 'rounded-[17px] bg-[#1e3b2f] px-4 py-2 text-base font-semibold text-[#f5f0e6]'
              : 'rounded-[17px] bg-[#ddd6c3] px-4 py-2 text-base'
          }
        >
          {titleCase(tab.replace('_', ' '))}
        </button>
      ))}
    </div>
  )
}

export default ReportStatusTabs