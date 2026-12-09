// StarRating: 1 to 5 stars. Shared, so other pages can use it too (RatingSummary, ReviewCard, Sean's userRating).
// Give it onChange (like the review form on My Quests does) and each star becomes a button you can click.
const STARS = [1, 2, 3, 4, 5]

function StarRating({ rating, onChange }) {
  // 4.4 -> 4 full stars, 4.5 -> 5. The rest are empty stars.
  const filled = Math.round(rating)

  // Just showing a rating, e.g. on a profile.
  if (!onChange) {
    return (
      <span aria-label={rating + ' out of 5 stars'} className="whitespace-nowrap">
        {STARS.map((star) => (
          <span key={star}>{star <= filled ? '★' : '☆'}</span>
        ))}
      </span>
    )
  }

  // Picking a rating in a form: clicking the 4th star gives 4.
  return (
    <span className="whitespace-nowrap">
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          aria-label={star + ' out of 5 stars'}
          className="px-0.5 text-2xl"
        >
          {star <= filled ? '★' : '☆'}
        </button>
      ))}
    </span>
  )
}

export default StarRating
