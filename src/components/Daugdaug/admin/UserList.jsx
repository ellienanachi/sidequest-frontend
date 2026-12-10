// UserList: one UserRow per user, A to Z.
import UserRow from './UserRow.jsx'

function UserList({ users, onModerate, onReinstate }) {
  if (users.length === 0) {
    return <p className="rounded-[17px] bg-[#7f8c6a] p-5 text-lg">No users here.</p>
  }

  return (
    <ul className="flex flex-col gap-3 rounded-[17px] bg-[#7f8c6a] p-5">
      {users.map((user) => (
        <UserRow key={user.id} user={user} onModerate={onModerate} onReinstate={onReinstate} />
      ))}
    </ul>
  )
}

export default UserList