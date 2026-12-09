// Quest More Info: /quests/4 shows quest 4 with the photo box, the giver's rating and the buttons.
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { CircleUser, MessagesSquare, Undo2 } from 'lucide-react'
import { getMe, saveUser } from '../../currentUser.js'
import { firstName } from '../../utils/format.js'
import { energyForSize } from '../../utils/lookups.js'
import useQuestDetails from '../../hooks/DelaCruz/useQuestDetails.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import QuestGallery from '../../components/DelaCruz/details/QuestGallery.jsx'
import PosterRating from '../../components/DelaCruz/details/PosterRating.jsx'
import QuestFacts from '../../components/DelaCruz/details/QuestFacts.jsx'
import QuestActions from '../../components/DelaCruz/details/QuestActions.jsx'
import DescriptionBox from '../../components/DelaCruz/details/DescriptionBox.jsx'
import ReportQuestButton from '../../components/DelaCruz/details/ReportQuestButton.jsx'

const TAKEN = ['accepted', 'in_progress', 'completed']

export default function QuestMoreInfo() {
  const me = getMe()
  const questId = Number(useParams().questId)
  const navigate = useNavigate()
  const details = useQuestDetails(questId, me)
  const [notice, setNotice] = useState('')

  if (details.loading) return <p className="p-10 text-center text-lg">Loading quest...</p>
  if (details.error) {
    return (
      <p className="p-10 text-center text-lg text-[#8a2f2f]">
        {details.error}. <Link to="/quests" className="underline">Back to the quests</Link>
      </p>
    )
  }

  const { quest, poster, acceptances, chat, saved } = details
  const isMine = quest.posterId === me.id
  const myRequest = acceptances.find((a) => a.adventurerId === me.id) || null
  const isTaken = acceptances.some((a) => TAKEN.includes(a.status))
  const waitingRequests = acceptances.filter((a) => a.status === 'requested').length

  async function handleRequest() {
    await details.request()
    setNotice('Request sent! ' + firstName(quest.posterName) + ' accepts or declines it. Track it in My Quests.')
  }

  async function handleRepost() {
    const copy = await details.repost()
    saveUser({ ...me, energy: me.energy - energyForSize(copy.size) })
    navigate('/quests/' + copy.id)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">QUESTS</h1>
        <SearchBar />
      </div>

      <article className="rounded-[17px] border-2 border-[#1e3b2f] p-5">
        <button type="button" onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-lg">
          <span className="grid size-9 place-items-center rounded-full bg-[#7f8c6a]">
            <Undo2 size={18} />
          </span>
          Go back
        </button>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <QuestGallery />
            <PosterRating poster={poster} />
          </div>

          <div className="flex flex-col gap-4">
            <QuestFacts quest={quest} statusText={isTaken && quest.status === 'OPEN' ? 'Taken' : ''} />
            {notice && <p className="rounded-[17px] bg-[#1e3b2f] p-4 text-lg text-[#f5f0e6]">{notice}</p>}
            {me.role !== 'ADMIN' && (
              <QuestActions
                quest={quest}
                me={me}
                isMine={isMine}
                isSaved={saved !== null}
                isTaken={isTaken}
                myRequest={myRequest}
                waitingRequests={waitingRequests}
                onRequest={handleRequest}
                onToggleSave={details.toggleSave}
                onCancel={details.cancel}
                onRepost={handleRepost}
              />
            )}
            <DescriptionBox text={quest.description} />
            {chat && (
              <Link
                to={'/messages?quest=' + questId}
                className="flex items-center justify-center gap-2 rounded-[12px] border-2 border-[#1e3b2f] px-5 py-3 text-lg hover:bg-[#ddd6c3]"
              >
                <MessagesSquare size={20} /> Open chat with {firstName(chat.otherUserName)}
              </Link>
            )}
            <Link
              to={'/profile/' + quest.posterId}
              className="flex items-center gap-2 rounded-[12px] bg-[#1e3b2f] px-5 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143]"
            >
              <CircleUser size={20} /> View {firstName(quest.posterName)}&apos;s Profile
            </Link>
            {!isMine && me.role !== 'ADMIN' && <ReportQuestButton onReport={details.report} />}
          </div>
        </div>
      </article>
    </div>
  )
}
