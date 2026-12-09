// RankProgress: rank title, points and the progress bar to the next rank.
import { Star } from "lucide-react";

function RankProgress({ rank }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[17px] border-[3px] border-[#1e3b2f] bg-[#f5f0e6] px-[18px] pb-6 pt-8">
      <div className="grid size-[140px] place-items-center rounded-full border-[6px] border-[#f5f0e6] bg-[#1e3b2f]">
        <Star size={84} fill="#7f8c6a" color="#7f8c6a" />
      </div>
      <p className="font-display text-[32px] uppercase leading-10">
        {rank.title}
      </p>
      <p className="text-xl text-[#7f8c6a]">
        Rank {rank.level} of {rank.maxLevel}
      </p>

      <p className="mt-6 font-display text-[32px]">
        {rank.nextRankPoints
          ? rank.points + " / " + rank.nextRankPoints
          : rank.points}
      </p>
      <div className="h-6 w-full overflow-hidden rounded-xl bg-[#ddd6c3]">
        <div
          className="h-6 bg-[#1e3b2f]"
          style={{ width: rank.progressPercent + "%" }}
        />
      </div>
      <p className="text-xl text-[#7f8c6a]">
        {rank.nextTitle
          ? rank.pointsToNext + " more to reach " + rank.nextTitle.toUpperCase()
          : "Top rank reached"}
      </p>
    </div>
  );
}

export default RankProgress;
