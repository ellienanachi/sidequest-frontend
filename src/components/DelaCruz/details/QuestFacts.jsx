import { Banknote, Clock, MapPin } from 'lucide-react'
import { clockTime, monthDay, peso, statusLabel, titleCase } from '../../../utils/format.js'

function Fact({ Icon, main, small }) {
  return (
    <div>
      <p className="flex items-center gap-1 text-lg">
        <Icon size={18} /> {main}
      </p>
      <p className="pl-6 text-sm text-[#526044]">{small}</p>
    </div>
  )
}

export default function QuestFacts({ quest, statusText }) {
  return (
    <div>
      <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">{quest.title}</h1>
      <div className="mt-2 flex flex-wrap gap-x-8 gap-y-2">
        <Fact Icon={Clock} main={monthDay(quest.deadline)} small={clockTime(quest.deadline)} />
        <Fact Icon={MapPin} main={quest.location || 'Anywhere'} small={'Posted by ' + quest.posterName} />
        <Fact Icon={Banknote} main={peso(quest.reward)} small="GCash | Maya | Cash" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-base">
        <span className="rounded-full border-2 border-[#1e3b2f] px-3">{titleCase(quest.size)} quest</span>
        <span className="rounded-full border-2 border-[#1e3b2f] px-3">{quest.categoryName}</span>
        {quest.status !== 'OPEN' && (
          <span className="rounded-full bg-[#c8b48a] px-3">{statusText || statusLabel(quest.status)}</span>
        )}
      </div>
    </div>
  )
}