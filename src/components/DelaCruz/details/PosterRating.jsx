const STARS = [5, 4, 3, 2, 1]

export default function PosterRating({ poster }) {
  const total = poster.reviews.length
  const name = poster.fullName.split(' ')[0].toUpperCase()

  return (
    <section>
      <h2 className="font-display text-[32px] text-[#1e3b2f]">{name}&apos;s RATING</h2>
      <div className="flex items-end gap-6">
        <p className="font-display text-7xl leading-none text-[#1e3b2f]">
          {poster.averageRating === null ? '–' : poster.averageRating.toFixed(1)}
          <span className="text-3xl">/5</span>
        </p>
        <ul className="flex-1 text-sm">
          {STARS.map((star) => {
            const count = poster.reviews.filter((r) => r.rating === star).length
            const percent = total === 0 ? 0 : (count / total) * 100
            return (
              <li key={star} className="flex items-center gap-2">
                <span className="w-7">★ {star}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#ddd6c3]">
                  <span className="block h-full rounded-full bg-[#1e3b2f]" style={{ width: percent + '%' }} />
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="mt-1 text-base text-[#526044]">
        {total === 0 ? 'No reviews yet' : 'From ' + total + (total === 1 ? ' review' : ' reviews')}
      </p>
    </section>
  )
}
