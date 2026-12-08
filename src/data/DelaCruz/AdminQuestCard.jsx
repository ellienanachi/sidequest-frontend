import { Link } from 'react-router'
import { dateTime, peso, titleCase } from '../../../utils/format.js'
import { DARK, OUTLINE } from '../../Sanchez/admin/adminStyles.js'

export default function AdminQuestCard({ quest }) {
  return (
    <li className="rounded-[17px] bg-[#f5f0e6] px-5 py-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#1e3b2f]">{quest.title}</h3>
        <span className="text-lg">{peso(quest.reward)}</span>
      </div>
      <p className="text-sm">
        {quest.categoryName} · {titleCase(quest.size)} · {quest.location} · Due {dateTime(quest.deadline)}
        {quest.repostedFromId && ' · Repost of quest #' + quest.repostedFromId}
      </p>
      <p className="mt-2 text-base whitespace-pre-line">{quest.description || 'No description.'}</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm">
          Posted by{' '}
          <Link to={'/profile/' + quest.posterId} className="underline">
            {quest.posterName}
          </Link>{' '}
          on {dateTime(quest.createdAt)}
        </p>
        {quest.status === 'PENDING' && (
          <span className="flex gap-2">
            <button type="button" className={DARK}>
              Approve
            </button>
            <button type="button" className={OUTLINE}>
              Reject
            </button>
          </span>
        )}
      </div>
    </li>
  )
}