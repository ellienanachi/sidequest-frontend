import { monthDay, peso } from '../../../utils/format.js'

export default function MyQuestCard({ quest, status, note, actions, children }) {
  return (
    <li className="rounded-[17px] bg-[#f5f0e6] px-5 py-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#1e3b2f]">{quest.title}</h3>
        <span
          className={
            'rounded-full px-3 py-0.5 text-sm ' +
            (status.dark ? 'bg-[#1e3b2f] text-[#f5f0e6]' : 'bg-[#c8b48a] text-[#1e3b2f]')
          }
        >
          {status.label}
        </span>
      </div>
      <div className="flex flex-wrap justify-between gap-2 text-sm">
        <span>
          {quest.categoryName} · {quest.location || 'Anywhere'} · Due {monthDay(quest.deadline)}
        </span>
        <span>{peso(quest.reward)}</span>
      </div>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
        <p className="text-base">{note}</p>
        <div className="flex flex-wrap gap-2">{actions}</div>
      </div>
      {children}
    </li>
  )
}