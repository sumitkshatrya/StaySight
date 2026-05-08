import { createElement } from 'react'
import { FaArrowTrendUp, FaCloudArrowDown, FaDoorClosed, FaMoneyBillWave } from 'react-icons/fa6'
import { formatCurrency, formatDateLabel } from '../../utils/date'
import EmptyState from '../ui/EmptyState'

function BookingSidebar({
  hotel,
  selection,
  selectionLabel,
  bookings,
  searchQuery,
  showSearchResults,
  onExport,
  onClose,
  rangeStats,
}) {
  const normalizedSearch = searchQuery.trim().toLowerCase()
  const searchActive = normalizedSearch.length > 0
  const hasActiveSelection = !!selection && !showSearchResults
  const isSearchResultsMode = showSearchResults || (!selection && searchActive)

  const stats = [
    {
      label: 'Occupancy',
      value: rangeStats ? `${rangeStats.occupancyRate}%` : '--',
      icon: FaDoorClosed,
    },
    {
      label: 'Revenue',
      value: rangeStats ? formatCurrency(rangeStats.revenue) : '--',
      icon: FaMoneyBillWave,
    },
    {
      label: 'Bookings',
      value: bookings.length,
      icon: FaArrowTrendUp,
    },
  ]

  const panel = (
    <div className="flex h-full flex-col rounded-[28px] border border-white/12 bg-slate-950/55 p-4 shadow-[0_24px_80px_rgba(8,15,35,0.45)] backdrop-blur-xl">
      <div className="border-b border-white/10 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-orange-200/70">Booking drilldown</p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {hasActiveSelection ? selectionLabel : isSearchResultsMode ? 'Search results' : 'Choose a date'}
            </h2>
            <p className="mt-2 text-sm text-slate-300/75">
              {hasActiveSelection
                ? `Showing overlapping reservations across ${hotel.name}.`
                : isSearchResultsMode
                ? `Showing results for "${searchQuery}" across ${hotel.name}.`
                : 'Tap or drag over the heatmap to reveal booking details.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onExport}
            disabled={!selection || bookings.length === 0}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-300/35 hover:bg-cyan-300/15 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FaCloudArrowDown />
            Export CSV
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {stats.map(({ label, value, icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/8 bg-white/8 p-3 text-left"
            >
              {createElement(icon, { className: 'text-sm text-cyan-200/80' })}
              <p className="mt-3 text-xs uppercase tracking-[0.28em] text-slate-400">{label}</p>
              <p className="mt-2 text-lg font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-y-auto pr-1">
        {!hasActiveSelection && !isSearchResultsMode ? (
          <EmptyState
            title="No range selected"
            description="Click a single day or drag across several days to inspect all overlapping stays."
            compact
          />
        ) : bookings.length === 0 ? (
          <EmptyState
            title="No matching bookings"
            description={
              isSearchResultsMode
                ? 'No reservations match your search query.'
                : 'This date range does not contain reservations after the current filters are applied.'
            }
            compact
          />
        ) : (
          <div className="space-y-3">
            {[...bookings]
              .sort((a, b) => a.checkInDate - b.checkInDate)
              .map((booking) => {
                const isMatch =
                  searchQuery.trim().length > 0 &&
                  booking.guestName.toLowerCase().includes(searchQuery.trim().toLowerCase())

                const statusColor =
                  booking.status === 'Confirmed'
                    ? 'border-emerald-400/40 bg-emerald-400/10'
                    : booking.status === 'Cancelled'
                    ? 'border-red-400/40 bg-red-400/10'
                    : booking.status === 'Checked In'
                    ? 'border-blue-400/40 bg-blue-400/10'
                    : 'border-white/8 bg-white/8'

                const statusBadgeColor =
                  booking.status === 'Confirmed'
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-100'
                    : booking.status === 'Cancelled'
                    ? 'border-red-400/50 bg-red-500/20 text-red-100'
                    : booking.status === 'Checked In'
                    ? 'border-blue-400/50 bg-blue-500/20 text-blue-100'
                    : 'border-white/10 bg-slate-950/55 text-slate-300'

                return (
                  <article
                    key={booking.id}
                    className={`rounded-3xl border p-3 sm:p-4 transition ${
                      isMatch
                        ? 'border-cyan-300/45 bg-cyan-300/12 shadow-[0_16px_40px_rgba(34,211,238,0.16)]'
                        : `${statusColor} hover:border-white/16 hover:bg-white/10`
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                          {booking.guestName}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300/75">
                          Room {booking.roomNumber} | {booking.roomType}
                        </p>
                      </div>
                      <span className={`rounded-full border px-2 sm:px-3 py-1 text-xs uppercase tracking-[0.25em] whitespace-nowrap ${statusBadgeColor}`}>
                        {booking.status}
                      </span>
                    </div>

                    <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-slate-200/85">
                      <div className="rounded-2xl bg-slate-950/45 p-2 sm:p-3">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Check-in</p>
                        <p className="mt-1 sm:mt-2 font-medium text-white text-sm sm:text-base">{formatDateLabel(booking.checkInDate)}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-950/45 p-2 sm:p-3">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Check-out</p>
                        <p className="mt-1 sm:mt-2 font-medium text-white text-sm sm:text-base">{formatDateLabel(booking.checkOutDate)}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-950/45 p-2 sm:p-3">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Nights</p>
                        <p className="mt-1 sm:mt-2 font-medium text-white text-sm sm:text-base">{booking.nights}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-950/45 p-2 sm:p-3">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Source</p>
                        <p className="mt-1 sm:mt-2 font-medium text-white text-sm sm:text-base">{booking.source}</p>
                      </div>
                      <div className="col-span-2 rounded-2xl bg-slate-950/45 p-2 sm:p-3">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Total amount</p>
                        <p className="mt-1 sm:mt-2 font-medium text-white text-sm sm:text-base">{formatCurrency(booking.totalAmount)}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden xl:block xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)]">{panel}</aside>

      <div className="xl:hidden">
        {selection ? (
          <>
            <button
              type="button"
              aria-label="Close booking details"
              onClick={onClose}
              className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm"
            />
            <div className="fixed inset-x-0 bottom-0 z-40 max-h-[78vh] rounded-t-[28px] border-t border-white/12 bg-slate-950/90 p-3 shadow-[0_-24px_80px_rgba(8,15,35,0.55)] backdrop-blur-2xl">
              {panel}
            </div>
          </>
        ) : null}
      </div>
    </>
  )
}

export default BookingSidebar
