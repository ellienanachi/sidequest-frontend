import { Link, useParams } from 'react-router'
import { CircleUser, Undo2 } from 'lucide-react'
import { SAMPLE_POSTERS, SAMPLE_QUESTS } from '../../data/DelaCruz/quests.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import QuestGallery from '../../components/DelaCruz/details/QuestGallery.jsx'
import PosterRating from '../../components/DelaCruz/details/PosterRating.jsx'
import QuestFacts from '../../components/DelaCruz/details/QuestFacts.jsx'
import QuestActions from '../../components/DelaCruz/details/QuestActions.jsx'
import DescriptionBox from '../../components/DelaCruz/details/DescriptionBox.jsx'
import ReportQuestButton from '../../components/DelaCruz/details/ReportQuestButton.jsx'

export default function QuestMoreInfo() {
  const questId = Number(useParams().questId)
  const quest = SAMPLE_QUESTS.find((q) => q.id === questId) || SAMPLE_QUESTS[0]
  const poster = SAMPLE_POSTERS[quest.posterId]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">QUESTS</h1>
        <SearchBar />
      </div>

      <article className="rounded-[17px] border-2 border-[#1e3b2f] p-5">
        <Link to="/quests" className="mb-4 flex items-center gap-2 text-lg">
          <span className="grid size-9 place-items-center rounded-full bg-[#7f8c6a]">
            <Undo2 size={18} />
          </span>
          Go back
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <QuestGallery />
            <PosterRating poster={poster} />
          </div>
          <div className="flex flex-col gap-4">
            <QuestFacts quest={quest} />
            <QuestActions />
            <DescriptionBox text={quest.description} />
            <Link
              to={'/profile/' + quest.posterId}
              className="flex items-center gap-2 rounded-[12px] bg-[#1e3b2f] px-5 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143]"
            >
              <CircleUser size={20} /> View {quest.posterName.split(' ')[0]}&apos;s Profile
            </Link>
            <ReportQuestButton />
          </div>
        </div>
      </article>
    </div>
  )
}