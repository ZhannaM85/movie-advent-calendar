import { DayCard } from './DayCard'
import type { CalendarLocale, ResolvedDay } from '../types/movie'

interface CalendarGridProps {
  days: ResolvedDay[]
  locale: CalendarLocale
  todayDay: number | null
  isWatched: (day: number) => boolean
  getAltTitle?: (day: ResolvedDay) => string | undefined
  onOpenDay: (day: ResolvedDay) => void
  onToggleWatched: (day: number) => void
}

export function CalendarGrid({
  days,
  locale,
  todayDay,
  isWatched,
  getAltTitle,
  onOpenDay,
  onToggleWatched,
}: CalendarGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {days.map((day) => (
        <DayCard
          key={`${locale}-${day.entry.day}`}
          day={day}
          locale={locale}
          isToday={todayDay === day.entry.day}
          watched={isWatched(day.entry.day)}
          altTitle={getAltTitle?.(day)}
          onOpen={() => onOpenDay(day)}
          onToggleWatched={() => onToggleWatched(day.entry.day)}
        />
      ))}
    </div>
  )
}
