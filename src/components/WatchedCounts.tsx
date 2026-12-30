import { useTranslation } from 'react-i18next'

interface WatchedCountsProps {
  watched: number
  total: number
}

export function WatchedCounts({ watched, total }: WatchedCountsProps) {
  const { t } = useTranslation()
  const unwatched = Math.max(0, total - watched)

  return (
    <p className="text-sm text-muted" role="status">
      <span className="font-semibold text-ink">{t('watchedCount', { count: watched })}</span>
      <span aria-hidden="true"> · </span>
      <span>{t('unwatchedCount', { count: unwatched })}</span>
    </p>
  )
}
