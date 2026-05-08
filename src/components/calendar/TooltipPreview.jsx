import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { formatCurrency, formatDateLabel } from '../../utils/date'

function TooltipPreview({ hoveredDay, position, showAlways }) {
  const tooltipRef = useRef(null)
  const [tooltipSize, setTooltipSize] = useState({ width: 280, height: 220 })

  useLayoutEffect(() => {
    if (!tooltipRef.current) return
    const rect = tooltipRef.current.getBoundingClientRect()
    if (rect.width && rect.height) {
      setTooltipSize({ width: rect.width, height: rect.height })
    }
  }, [hoveredDay, showAlways])

  const isSelectedSnapshot = showAlways && !position?.top

  const clampedPositionStyle = useMemo(() => {
    if (!position && !isSelectedSnapshot) return {}

    // Selected snapshot: anchor near top center and keep within viewport.
    if (isSelectedSnapshot) {
      const left = Math.min(
        Math.max(window.innerWidth / 2 - tooltipSize.width / 2, 12),
        window.innerWidth - tooltipSize.width - 12,
      )
      const top = 12
      return { top, left }
    }

    if (!position) return {}

    const preferredLeft = position.left + position.width + 14
    const preferredTop = position.top - 12

    const left = Math.min(
      Math.max(preferredLeft, 12),
      window.innerWidth - tooltipSize.width - 12,
    )

    const top = Math.min(
      Math.max(preferredTop, 12),
      window.innerHeight - tooltipSize.height - 12,
    )

    return { top, left }
  }, [isSelectedSnapshot, position, tooltipSize.height, tooltipSize.width])

  if (!hoveredDay) return null

  return (
    <div
      ref={tooltipRef}
      className={`pointer-events-none fixed z-40 min-w-56 rounded-3xl border border-white/12 bg-slate-950/95 p-4 shadow-[0_18px_48px_rgba(8,15,35,0.45)] backdrop-blur-xl ${
        showAlways ? 'block' : ''
      }`}
      style={clampedPositionStyle}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/75">Daily snapshot</p>
      <h3 className="mt-2 text-lg font-semibold text-white">{formatDateLabel(hoveredDay.date)}</h3>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-white/8 p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Occupied</p>
          <p className="mt-2 font-semibold text-white">{hoveredDay.occupiedRooms}</p>
        </div>
        <div className="rounded-2xl bg-white/8 p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Bookings</p>
          <p className="mt-2 font-semibold text-white">{hoveredDay.bookingCount}</p>
        </div>
        <div className="col-span-2 rounded-2xl bg-white/8 p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Revenue</p>
          <p className="mt-2 font-semibold text-white">{formatCurrency(hoveredDay.revenue)}</p>
        </div>
      </div>
    </div>
  )
}

export default TooltipPreview

