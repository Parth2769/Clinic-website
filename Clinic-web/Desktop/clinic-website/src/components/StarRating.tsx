export default function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-accent"
        >
          <polygon points="12 2 15.1 8.6 22.2 9.6 17.1 14.6 18.3 21.6 12 18.3 5.7 21.6 6.9 14.6 1.8 9.6 8.9 8.6" />
        </svg>
      ))}
    </div>
  )
}
