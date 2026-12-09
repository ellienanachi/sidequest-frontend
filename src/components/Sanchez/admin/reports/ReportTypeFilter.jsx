// ReportTypeFilter: all, QUEST, USER or ACCEPTANCE (disputes).
function ReportTypeFilter({ targetType, onChange }) {
  return (
    <label className="text-base">
      Show{' '}
      <select
        value={targetType}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-[17px] border border-[#7f8c6a] bg-white p-2"
      >
        <option value="">All reports</option>
        <option value="QUEST">Quests</option>
        <option value="USER">Users</option>
        <option value="ACCEPTANCE">Disputes</option>
      </select>
    </label>
  )
}

export default ReportTypeFilter