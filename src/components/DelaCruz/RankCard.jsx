import { Star, Info } from 'lucide-react'

export default function RankCard({rank}){
    const percent = (rank.points / rank.nextPoints) * 100;

    return(
        <div className = "rank">
            <div className = "badge"><Star size = {34} fill = "currentColor" /></div>
            <h3>{rank.title.toUpperCase()}</h3>
            <p className = "small">Rank {rank.level} of {rank.maxLevel}</p>

            <p className = "points">{rank.options} / {rank.nextPoints}</p>
            <div className = "bar"><span style={{width: `${percent}%`}} /></div>
            <p className = "small">{rank.nextPoints - rank.points} more to reach {rank.nextTitle.toUpperCase()}</p>

            <button className = "btn"><Info size = {13} /> More details on tiers </button>
        </div>
    )
}