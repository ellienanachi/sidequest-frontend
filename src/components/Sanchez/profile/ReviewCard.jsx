// ReviewCard: one review (reviewer, stars, comment, quest title, date).
import StarRating from '../StarRating.jsx'

function ReviewCard({ review }) {
  const date = new Date(review.createdAt).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <li className="rounded-[17px] bg-[#f5f0e6] p-3.5">
      <div className="flex justify-between gap-3 text-xl">
        <p className="font-display font-bold">{review.reviewerName}</p>
        <StarRating rating={review.rating} />
      </div>
      <p className="mt-1 text-lg">&ldquo;{review.comment}&rdquo;</p>
      <div className="mt-1 flex justify-between gap-2.5">
        <p>{review.questTitle}</p>
        <p className="text-[15px]">{date}</p>
      </div>
    </li>
  )
}

export default ReviewCard