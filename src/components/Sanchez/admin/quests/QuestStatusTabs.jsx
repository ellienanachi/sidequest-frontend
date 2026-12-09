// QuestStatusTabs: Waiting (PENDING), Approved (OPEN, on the Quest Board) and Rejected tabs.
const TABS = [
  { status: 'PENDING', label: 'Waiting' },
  { status: 'OPEN', label: 'Approved' },
  { status: 'REJECTED', label: 'Rejected' },
]

function QuestStatusTabs({ status, onChange }) {
  return (
    <div className="flex gap-2">
      {TABS.map((tab) => (
        <button
          key={tab.status}
          type="button"
          onClick={() => onChange(tab.status)}
          className={
            tab.status === status
              ? 'rounded-[17px] bg-[#1e3b2f] px-4 py-2 text-base font-semibold text-[#f5f0e6]'
              : 'rounded-[17px] bg-[#ddd6c3] px-4 py-2 text-base'
          }
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default QuestStatusTabs