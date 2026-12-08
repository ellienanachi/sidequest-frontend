import { Link } from 'react-router'

function NotFound() {
  return (
    <div className="rounded-[17px] bg-[#7f8c6a] p-8">
      <h1 className="font-display text-4xl">Nothing here yet</h1>
      <p className="mt-3 text-lg">
        This page doesn&apos;t exist, or it belongs to Hynes or Riley and isn&apos;t in this repo
        yet (Home, Quests, My Quests, New Quest, Saved Quests, Settings, Notifications and Log Out).
      </p>
      <Link
        to="/messages"
        className="mt-6 inline-block rounded-[17px] bg-[#1e3b2f] px-6 py-2 text-lg text-[#f5f0e6]"
      >
        Go to Messages
      </Link>
    </div>
  )
}

export default NotFound