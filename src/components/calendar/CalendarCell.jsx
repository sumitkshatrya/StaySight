import { formatShortDayNumber } from '../../utils/date'

function getHeatmapStyles(occupancyRate) {
  if (occupancyRate >= 0.9) {
    return 'from-orange-400/90 via-rose-400/80 to-rose-500/90 text-white shadow-[0_16px_36px_rgba(251,113,133,0.35)]'
  }

  if (occupancyRate >= 0.7) {
    return 'from-amber-300/80 via-orange-300/75 to-orange-400/80 text-slate-950 shadow-[0_14px_30px_rgba(251,146,60,0.28)]'
  }

  if (occupancyRate >= 0.45) {
    return 'from-emerald-300/75 via-teal-300/70 to-cyan-300/75 text-slate-950 shadow-[0_12px_28px_rgba(45,212,191,0.18)]'
  }

  if (occupancyRate > 0) {
    return 'from-slate-300/18 via-cyan-300/10 to-slate-300/18 text-white shadow-[0_10px_20px_rgba(8,15,35,0.16)]'
  }

  return 'from-slate-900/90 via-slate-800/85 to-slate-900/90 text-slate-200'
}

function CalendarCell({
  day,
  isSelected,
  isRangeEdge,
  onPointerDown,
  onPointerEnter,
  onMouseEnter,
  onMouseLeave,
  onActivate,
}) {
  const selectionStyles = isSelected
    ? 'ring-2 ring-cyan-300/75 ring-offset-2 ring-offset-[#09111d]'
    : 'ring-1 ring-white/6'
  const mutedStyles = day.isCurrentMonth ? '' : 'opacity-55'
  const todayStyles = day.isToday ? 'border-cyan-300/55' : 'border-white/10'
  const edgeStyles = isRangeEdge ? 'scale-[1.02]' : ''

  return (
    <button
      type="button"
      onPointerDown={() => onPointerDown(day)}
      onPointerEnter={() => onPointerEnter(day)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={() => onMouseEnter()}
      onBlur={onMouseLeave}
      onClick={() => onActivate(day)}
      className={`group relative min-h-[98px] overflow-hidden rounded-[22px] border bg-gradient-to-br p-3 text-left transition duration-200 ease-out hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_22px_46px_rgba(8,15,35,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 ${getHeatmapStyles(
        day.occupancyRate,
      )} ${selectionStyles} ${mutedStyles} ${todayStyles} ${edgeStyles}`}

      aria-label={`${day.label}, ${day.bookingCount} bookings, ${day.occupiedRooms} occupied rooms`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm font-semibold">{formatShortDayNumber(day.date)}</span>
        {day.isToday ? (
          <span className="rounded-full border border-cyan-300/45 bg-cyan-300/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-100">
            Today
          </span>
        ) : null}
      </div>

      <div className="mt-6 flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-current/70">Occupancy</p>
          <p className="mt-1 text-xl font-semibold">{Math.round(day.occupancyRate * 100)}%</p>
        </div>
        <div className="text-right text-xs text-current/75">
          <p>{day.occupiedRooms} rooms</p>
          <p>{day.bookingCount} bookings</p>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 h-1.5 overflow-hidden rounded-full bg-black/15 pointer-events-none">
        <div
          className="h-full rounded-full bg-white/75 transition-all duration-200"
          style={{ width: `${Math.max(day.occupancyRate * 100, day.occupancyRate > 0 ? 10 : 0)}%` }}
        />
      </div>
    </button>
  )
}

export default CalendarCell
