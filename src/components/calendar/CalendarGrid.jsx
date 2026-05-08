import { useMemo } from 'react'
import { isDateWithinRange } from '../../utils/date'
import CalendarCell from './CalendarCell'
import TooltipPreview from './TooltipPreview'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function CalendarGrid({
  days,
  selection,
  hoveredDay,
  onHoverDay,
  onPointerDownDay,
  onPointerEnterDay,
  onActivateDay,
}) {
  const selectionStartIso = selection?.start.toISOString().slice(0, 10)
  const selectedDay = useMemo(
    () => (selectionStartIso ? days.find((day) => day.iso === selectionStartIso) ?? null : null),
    [days, selectionStartIso],
  )

  const tooltipDay = useMemo(
    () => selectedDay || (days.find((day) => day.iso === hoveredDay?.iso) ?? null),
    [days, hoveredDay, selectedDay],
  )

  return (
    <div className="mt-5">
      <div className="grid grid-cols-7 gap-2 px-1 text-center text-xs uppercase tracking-[0.35em] text-slate-400">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isSelected = selection
            ? isDateWithinRange(day.date, selection.start, selection.end)
            : false
          const isRangeEdge =
            selection &&
            (day.iso === selection.start.toISOString().slice(0, 10) ||
              day.iso === selection.end.toISOString().slice(0, 10))

          return (
            <CalendarCell
              key={day.iso}
              day={day}
              isSelected={isSelected}
              isRangeEdge={isRangeEdge}
              onPointerDown={onPointerDownDay}
              onPointerEnter={onPointerEnterDay}
              onMouseEnter={(event) => {
                const rect = event.currentTarget.getBoundingClientRect()
                onHoverDay({
                  iso: day.iso,
                  top: rect.top + window.scrollY,
                  left: rect.left + window.scrollX,
                  width: rect.width,
                })
              }}
              onMouseLeave={() => onHoverDay(null)}
              onActivate={onActivateDay}
            />
          )
        })}
      </div>

      <TooltipPreview 
        hoveredDay={tooltipDay} 
        position={selectedDay ? null : hoveredDay} 
        showAlways={!!selectedDay} 
      />
    </div>
  )
}

export default CalendarGrid
