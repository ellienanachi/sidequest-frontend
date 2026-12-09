// StarRating: 1 to 5 stars. Shared, so other pages can use it too (RatingSummary, ReviewCard, Sean's userRating).
const STARS = [1, 2, 3, 4, 5]

function StarRating({ rating }) {
  // 4.4 -> 4 full stars, 4.5 -> 5. The rest are empty stars.
  const filled = Math.round(rating)

  return (
    <span aria-label={rating + ' out of 5 stars'} className="whitespace-nowrap">
      {STARS.map((star) => (
        <span key={star}>{star <= filled ? '★' : '☆'}</span>
      ))}
    </span>
  )
}

export default StarRating