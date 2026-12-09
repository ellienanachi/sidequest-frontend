// UserStatusFilter: all, ACTIVE, PENDING, SUSPENDED or BANNED.
function UserStatusFilter({ status, onChange }) {
  return (
    <label className="text-base">
      Show{' '}
      <select
        value={status}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-[17px] border border-[#7f8c6a] bg-white p-2"
      >
        <option value="">Everyone</option>
        <option value="ACTIVE">Active</option>
        <option value="PENDING">Pending ID check</option>
        <option value="SUSPENDED">Suspended</option>
        <option value="BANNED">Banned</option>
      </select>
    </label>
  )
}

export default UserStatusFilter