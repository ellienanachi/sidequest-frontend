import { Link } from 'react-router'
import { getMe } from '../../../currentUser.js'

function NotFound() {
  // Send admins back to their own pages, and students to Home.
  let backTo = '/home'
  let backLabel = 'Go to Home'
  if (getMe().role === 'ADMIN') {
    backTo = '/admin/quests'
    backLabel = 'Go to Quest approval'
  }

  return (
    <div className="rounded-[17px] bg-[#7f8c6a] p-8">
      <h1 className="font-display text-4xl">Nothing here yet</h1>
      <p className="mt-3 text-lg">This page doesn&apos;t exist.</p>
      <Link
        to={backTo}
        className="mt-6 inline-block rounded-[17px] bg-[#1e3b2f] px-6 py-2 text-lg text-[#f5f0e6]"
      >
        {backLabel}
      </Link>
    </div>
  )
}

export default NotFound
