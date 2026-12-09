// ReviewList: one ReviewCard per review, newest first.
import ReviewCard from './ReviewCard.jsx'

function ReviewList({ reviews }) {
  return (
    <section className="rounded-[17px] bg-[#7f8c6a] p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[26px]">Reviews ({reviews.length})</h2>
        <p className="text-[17px]">Newest first</p>
      </div>

      {reviews.length === 0 && <p className="mt-3 text-lg">No reviews yet.</p>}

      {/* The backend already sends them newest first, so we keep its order. */}
      <ul className="mt-3 flex flex-col gap-3">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
    </section>
  )
}

export default ReviewList