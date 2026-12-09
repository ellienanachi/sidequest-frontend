// RatingSummary: average rating (null when there are no reviews) and review count.
// Shown as the three small cards from the Figma file, with rank points as the third.
function StatCard({ value, label }) {
  return (
    <div className="flex-1 rounded-[17px] bg-[#ddd6c3] p-3">
      <p className="font-display text-[30px] leading-[38px]">{value}</p>
      <p className="text-[17px]">{label}</p>
    </div>
  )
}

function RatingSummary({ averageRating, reviewCount, points }) {
  const rating = averageRating === null ? '–' : averageRating.toFixed(1) + ' ★'

  return (
    <div className="flex gap-3.5">
      <StatCard value={rating} label={averageRating === null ? 'No ratings yet' : 'Average rating'} />
      <StatCard value={reviewCount} label="Reviews received" />
      <StatCard value={points} label="Rank points" />
    </div>
  )
}

export default RatingSummary