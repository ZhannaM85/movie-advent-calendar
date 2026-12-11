import { useTranslation } from 'react-i18next'

interface WatchedToggleProps {
  watched: boolean
  onToggle: () => void
  /** Larger control for detail sheet / spotlight */
  size?: 'sm' | 'md'
}

/** Christmas bauble — filled when watched, outline when not. */
export function WatchedToggle({
  watched,
  onToggle,
  size = 'sm',
}: WatchedToggleProps) {
  const { t } = useTranslation()
  const px = size === 'md' ? 40 : 34

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      className={[
        'inline-flex items-center justify-center rounded-full border shadow-sm transition',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry',
        watched
          ? 'border-berry/50 bg-berry text-white shadow-md shadow-berry/30'
          : 'border-gold/35 bg-snow/90 text-berry hover:border-gold/55 hover:bg-frost',
      ].join(' ')}
      style={{ width: px, height: px }}
      aria-pressed={watched}
      aria-label={watched ? t('markUnwatched') : t('markWatched')}
      title={watched ? t('markUnwatched') : t('markWatched')}
    >
      <BaubleIcon className={size === 'md' ? 'h-5 w-5' : 'h-4 w-4'} />
    </button>
  )
}

function BaubleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Cap */}
      <rect x="9.5" y="2" width="5" height="3.5" rx="0.8" />
      <path
        d="M12 2.2c0-1.2.9-2 2-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Ornament body */}
      <circle cx="12" cy="14" r="8" />
      {/* Highlight */}
      <ellipse cx="9.2" cy="11.2" rx="2.2" ry="3" fill="white" opacity="0.35" />
    </svg>
  )
}
