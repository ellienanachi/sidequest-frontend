// RankLadder: all six ranks (Recruit to Legend), with the current one highlighted.
// The same ladder as the backend's Rank enum. It never changes, so it lives outside the component.
const RANKS = [
  { level: 1, title: "Recruit", minPoints: 0 },
  { level: 2, title: "Page", minPoints: 30 },
  { level: 3, title: "Squire", minPoints: 80 },
  { level: 4, title: "Knight", minPoints: 160 },
  { level: 5, title: "Champion", minPoints: 300 },
  { level: 6, title: "Legend", minPoints: 500 },
];

function RankLadder({ currentLevel }) {
  return (
    <section className="rounded-[17px] bg-[#7f8c6a] p-5">
      <h2 className="font-display text-[26px]">Rank ladder</h2>
      <ol className="mt-3 flex flex-col gap-3">
        {RANKS.map((rank) => (
          <li
            key={rank.level}
            className={
              rank.level === currentLevel
                ? "flex items-center justify-between rounded-[17px] border-2 border-[#c8b48a] bg-[#1e3b2f] p-3 text-[#f5f0e6]"
                : "flex items-center justify-between rounded-[17px] bg-[#f5f0e6] p-3"
            }
          >
            <span
              className={
                rank.level === currentLevel
                  ? "font-display text-xl font-bold"
                  : "text-xl"
              }
            >
              {rank.title}
            </span>
            <span className="text-[17px]">{rank.minPoints} pts</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default RankLadder;
