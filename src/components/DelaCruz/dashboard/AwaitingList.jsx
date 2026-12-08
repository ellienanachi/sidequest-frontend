import { Link } from 'react-router'

export default function AwaitingList({ quests }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-2xl text-[#1e3b2f]">Awaiting Approval</h2>
      {quests.length === 0 ? (
        <p className="text-base text-[#526044]">Nothing waiting. Your new quests show up here until an admin approves them.</p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {quests.map((quest) => (
            <li key={quest.id}>
              <Link
                to={'/quests/' + quest.id}
                className="block truncate rounded-[12px] bg-[#ddd6c3] px-4 py-2.5 text-base font-bold text-[#1e3b2f] hover:bg-[#cfc6ae]"
              >
                {quest.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}