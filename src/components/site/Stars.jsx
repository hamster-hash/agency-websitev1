// Five stars with a partial fill. data-star attributes let Motion.jsx
// animate the fill from one rating to another.
export default function Stars({ rating, from }) {
  const pct = (r) => `${Math.max(0, Math.min(5, r)) * 20}%`
  return (
    <span className="star-bar" role="img" aria-label={`${rating} out of 5 stars`}>
      ★★★★★
      <span
        className="fill"
        style={{ width: pct(rating) }}
        {...(from != null ? { 'data-star-from': pct(from), 'data-star-to': pct(rating) } : {})}
        aria-hidden="true"
      >
        ★★★★★
      </span>
    </span>
  )
}
