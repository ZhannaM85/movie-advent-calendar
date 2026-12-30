interface StarRatingDisplayProps {
  value: number
  className?: string
}

/** Compact read-only stars for calendar cards. */
export function StarRatingDisplay({ value, className }: StarRatingDisplayProps) {
  return (
    <p className={className} aria-hidden="true">
      {'★'.repeat(value)}
      <span className="text-muted/40">{'★'.repeat(Math.max(0, 5 - value))}</span>
    </p>
  )
}
