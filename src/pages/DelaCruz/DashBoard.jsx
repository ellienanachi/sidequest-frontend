import { Info } from 'lucide-react'
import SearchBar from '../../components/DelaCruz/SearchBar.jsx'
import QuestRow from '../../components/DelaCruz/QuestRow.jsx'
import RankCard from '../../components/DelaCruz/RankCard.jsx'
import { QUESTS, RANK, AWAITING } from '../../utils/data.js'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <main>
        <SearchBar />
        <h1 className="hello">HELLO! Welcome Back,</h1>
        <p className="username">User</p>
        <p className="sub">What do you want to do right now?</p>

        <section className="panel">
          <h2>Here are THREE Quests near you:</h2>
          <div className="pills">
            <button className="pill on">Show All</button>
            <button className="pill">Relocate</button>
          </div>
          {QUESTS.map((q) => <QuestRow key={q.id} {...q} />)}
        </section>
      </main>

      <aside className="right">
        <RankCard rank={RANK} />
        <button className="btn"><Info size={14} /> More details on tiers</button>

        <h3>Awaiting Approval</h3>
        {AWAITING.map((text, i) => <div className="await" key={i}>{text}</div>)}

        <button className="btn bottom">View all quests details</button>
      </aside>
    </div>
  )
}