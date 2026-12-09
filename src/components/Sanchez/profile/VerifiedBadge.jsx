// VerifiedBadge: "Guild admin" for the admin, "Verified student" once a student's ID is checked.
function VerifiedBadge({ role, verified }) {
  let label = null
  if (role === 'ADMIN') label = 'Guild admin'
  else if (verified) label = 'Verified student'

  if (!label) return null

  return <span className="rounded-[17px] bg-[#f5f0e6] px-4 py-0.5 text-lg">{label}</span>
}

export default VerifiedBadge