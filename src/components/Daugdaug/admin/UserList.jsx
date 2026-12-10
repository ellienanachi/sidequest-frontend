// UserList: one UserRow per user, A to Z.
import UserRow from './UserRow.jsx'

function UserList({ users, verifications, onModerate, onReinstate, onApprove, onDisapprove }) {
  if (users.length === 0) {
    return <p className="rounded-[17px] bg-[#7f8c6a] p-5 text-lg">No users here.</p>
  }

  // Each row also gets its user's ID check that still waits for an admin (undefined if none).
  return (
    <ul className="flex flex-col gap-3 rounded-[17px] bg-[#7f8c6a] p-5">
      {users.map((user) => (
        <UserRow
          key={user.id}
          user={user}
          verification={verifications.find((v) => v.userId === user.id && v.status === 'PENDING')}
          onModerate={onModerate}
          onReinstate={onReinstate}
          onApprove={onApprove}
          onDisapprove={onDisapprove}
        />
      ))}
    </ul>
  )
}

export default UserList
