//   GET    /api/quests/{id}                                   the quest
//   GET    /api/profiles/{posterId}/public                    the quest giver's name and rating
//   GET    /api/quest-acceptances/quest/{id}                  who asked to do it
//   GET    /api/messages/conversations?userId=                to link your chat about it
//   GET    /api/saved-quests/user/{you}                       is it bookmarked?
//   POST   /api/quest-acceptances                             Request Listing
//   POST   /api/saved-quests, DELETE /api/saved-quests/{id}   the bookmark
//   POST   /api/quests/{id}/cancel, /repost                   your own quest
//   POST   /api/reports                                       Report this quest
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { CircleUser, MessagesSquare, Undo2 } from 'lucide-react'
import { getMe, saveUser } from '../../currentUser.js'
import { deleteJson, getJson, postJson } from '../../utils/api.js'
import { firstName } from '../../utils/format.js'
import { energyForSize, withNames } from '../../utils/lookups.js'
import { tellUser } from '../../utils/notify.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import QuestGallery from '../../components/DelaCruz/details/QuestGallery.jsx'
import PosterRating from '../../components/DelaCruz/details/PosterRating.jsx'
import QuestFacts from '../../components/DelaCruz/details/QuestFacts.jsx'
import QuestActions from '../../components/DelaCruz/details/QuestActions.jsx'
import DescriptionBox from '../../components/DelaCruz/details/DescriptionBox.jsx'
import ReportQuestButton from '../../components/DelaCruz/details/ReportQuestButton.jsx'

// Someone is already doing the quest when their request has one of these statuses.
const TAKEN = ['accepted', 'in_progress', 'completed']

export default function QuestMoreInfo() {
  const me = getMe()
  const questId = Number(useParams().questId)
  const navigate = useNavigate()

  const [quest, setQuest] = useState(null)
  const [poster, setPoster] = useState(null)
  const [acceptances, setAcceptances] = useState([])
  const [chat, setChat] = useState(null) // your chat about this quest, if there is one
  const [saved, setSaved] = useState(null) // your bookmark, if there is one
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [reloadCount, setReloadCount] = useState(0) // add 1 to load everything again

  useEffect(() => {
    let ignore = false

    async function loadQuest() {
      try {
        const questData = await getJson('/quests/' + questId)
        const namedQuests = await withNames([questData])
        const posterData = await getJson('/profiles/' + questData.posterId + '/public')
        const acceptanceData = await getJson('/quest-acceptances/quest/' + questId)
        const conversations = await getJson('/messages/conversations?userId=' + me.id)
        const savedList = await getJson('/saved-quests/user/' + me.id)

        if (!ignore) {
          setQuest(namedQuests[0])
          setPoster(posterData)
          setAcceptances(acceptanceData)
          setChat(conversations.find((c) => c.questId === questId) || null)
          setSaved(savedList.find((s) => s.questId === questId) || null)
          setError('')
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      }
    }

    loadQuest()
    return () => {
      ignore = true
    }
  }, [questId, me.id, reloadCount])

  if (error) {
    return (
      <p className="p-10 text-center text-lg text-[#8a2f2f]">
        {error}. <Link to="/quests" className="underline">Back to the quests</Link>
      </p>
    )
  }
  // Nothing loaded yet, or still the last quest (after Repost we open the new copy).
  if (quest === null || quest.id !== questId) {
    return <p className="p-10 text-center text-lg">Loading quest...</p>
  }

  const isMine = quest.posterId === me.id
  const myRequest = acceptances.find((a) => a.adventurerId === me.id) || null
  const isTaken = acceptances.some((a) => TAKEN.includes(a.status))
  const waitingRequests = acceptances.filter((a) => a.status === 'requested').length

  async function handleRequest() {
    await postJson('/quest-acceptances', { questId: questId, adventurerId: me.id, status: 'requested' })
    // The backend only alerts the adventurer, so tell the quest giver here.
    await tellUser(
      quest.posterId,
      questId,
      'quest_requested',
      me.fullName + ' wants to do your quest "' + quest.title + '". Accept or decline it in My Quests.'
    )
    setNotice('Request sent! ' + firstName(quest.posterName) + ' accepts or declines it. Track it in My Quests.')
    setReloadCount(reloadCount + 1)
  }

  async function handleToggleSave() {
    if (saved) {
      await deleteJson('/saved-quests/' + saved.id)
      setSaved(null)
    } else {
      const newSaved = await postJson('/saved-quests', { userId: me.id, questId: questId })
      setSaved(newSaved)
    }
  }

  async function handleCancel() {
    await postJson('/quests/' + questId + '/cancel')
    setReloadCount(reloadCount + 1)
  }

  // A new copy, due in 7 days, that waits for admin approval again. Then we open it.
  async function handleRepost() {
    const copy = await postJson('/quests/' + questId + '/repost')
    saveUser({ ...me, energy: me.energy - energyForSize(copy.size) })
    navigate('/quests/' + copy.id)
  }

  async function handleReport(reason) {
    await postJson('/reports', { reporterId: me.id, targetType: 'QUEST', targetId: questId, reason: reason })
  }

  let statusText = ''
  if (isTaken && quest.status === 'OPEN') {
    statusText = 'Taken'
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
            <QuestFacts quest={quest} statusText={statusText} />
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
                onToggleSave={handleToggleSave}
                onCancel={handleCancel}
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
            {!isMine && me.role !== 'ADMIN' && <ReportQuestButton onReport={handleReport} />}
          </div>
        </div>
      </article>
    </div>
  )
}