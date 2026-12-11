import { DayCard } from './DayCard'
import type { CalendarLocale, ResolvedDay } from '../types/movie'

interface CalendarGridProps {
  days: ResolvedDay[]
  locale: CalendarLocale
  todayDay: number | null
  onOpenDay: (day: ResolvedDay) => void
}

export function CalendarGrid({
  days,
  locale,
  todayDay,
  onOpenDay,
}: CalendarGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {days.map((day) => (
        <DayCard
          key={`${locale}-${day.entry.day}`}
          day={day}
          locale={locale}
          isToday={todayDay === day.entry.day}
          onOpen={() => onOpenDay(day)}
        />
      ))}
    </div>
  )
}
