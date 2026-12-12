import { useTranslation } from 'react-i18next'

interface RussianTitlesToggleProps {
  enabled: boolean
  onToggle: () => void
}

export function RussianTitlesToggle({ enabled, onToggle }: RussianTitlesToggleProps) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      className={[
        'rounded-full border px-3 py-1.5 text-sm font-semibold shadow-sm backdrop-blur transition',
        enabled
          ? 'border-pine bg-pine text-white'
          : 'border-gold/25 bg-snow/80 text-muted hover:text-ink',
      ].join(' ')}
    >
      {t('showRuTitles')}
    </button>
  )
}
