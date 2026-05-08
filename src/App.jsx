import { useEffect, useMemo, useRef, useState } from 'react'
import BookingSidebar from './components/booking/BookingSidebar'
import CalendarGrid from './components/calendar/CalendarGrid'
import HeatmapLegend from './components/calendar/HeatmapLegend'
import Navbar from './components/dashboard/Navbar'
import StatsCards from './components/dashboard/StatsCards'
import FiltersBar from './components/filters/FiltersBar'
import SearchBar from './components/filters/SearchBar'
import EmptyState from './components/ui/EmptyState'
import ErrorState from './components/ui/ErrorState'
import KeyboardShortcutsModal from './components/ui/KeyboardShortcutsModal'
import LoadingSkeleton from './components/ui/LoadingSkeleton'
import { useBookingsData } from './hooks/useBookingsData'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useLocalStorageState } from './hooks/useLocalStorageState'
import {
  clampMonthStart,
  formatDateLabel,
  formatMonthYear,
  isSameDay,
  parseISODate,
  startOfMonth,
  toISODate,
} from './utils/date'
import { downloadBookingsCsv } from './utils/exportCsv'
import {
  deriveVisibleBookings,
  getBookingFilterOptions,
  getBookingsForRange,
  getCalendarMetrics,
  getDashboardStats,
  getOccupancyTimeline,
} from './utils/occupancy'

const DEFAULT_FILTERS = {
  roomType: 'all',
  status: 'all',
  source: 'all',
  nights: 'all',
}

function App() {
  const { data, bookings, hotel, loading, error } = useBookingsData()
  const [activeMonth, setActiveMonth] = useLocalStorageState(
    'staysight-active-month',
    toISODate(startOfMonth(new Date())),
  )
  const [filters, setFilters] = useLocalStorageState('staysight-filters', DEFAULT_FILTERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selection, setSelection] = useState(null)
  const [dragState, setDragState] = useState(null)
  const [hoveredDay, setHoveredDay] = useState(null)
  const [showHelp, setShowHelp] = useState(false)
  const searchInputRef = useRef(null)

  const currentMonth = useMemo(
    () => clampMonthStart(parseISODate(activeMonth)),
    [activeMonth],
  )

  const filterOptions = useMemo(
    () => getBookingFilterOptions(bookings, hotel),
    [bookings, hotel],
  )

  const visibleBookings = useMemo(
    () => deriveVisibleBookings(bookings, filters, searchQuery),
    [bookings, filters, searchQuery],
  )

  const occupancyTimeline = useMemo(
    () => getOccupancyTimeline(visibleBookings),
    [visibleBookings],
  )

  const calendarMetrics = useMemo(
    () => getCalendarMetrics({
      monthDate: currentMonth,
      occupancyTimeline,
      totalRooms: hotel.totalRooms,
    }),
    [currentMonth, occupancyTimeline, hotel.totalRooms],
  )

  const selectedBookings = useMemo(() => {
    if (!selection) {
      return []
    }

    return getBookingsForRange(visibleBookings, selection.start, selection.end)
  }, [visibleBookings, selection])

  const searchResults = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase()

    if (normalizedSearch.length === 0) {
      return []
    }

    return visibleBookings.filter((booking) => booking.guestName.toLowerCase().includes(normalizedSearch))
  }, [searchQuery, visibleBookings])

  const showSearchResults = searchResults.length > 0 && selectedBookings.length === 0
  const sidebarBookings = showSearchResults ? searchResults : selectedBookings

  const dashboardStats = useMemo(
    () => getDashboardStats({
      monthDate: currentMonth,
      visibleBookings,
      totalRooms: hotel.totalRooms,
      roomTypes: hotel.roomTypes,
    }),
    [currentMonth, visibleBookings, hotel.totalRooms, hotel.roomTypes],
  )

  useEffect(() => {
    if (loading || selection || calendarMetrics.days.length === 0) {
      return
    }

    const todayCell = calendarMetrics.days.find((day) => day.isToday) ?? calendarMetrics.days[0]
    setSelection({ start: todayCell.date, end: todayCell.date })
  }, [loading, selection, calendarMetrics.days])

  useEffect(() => {
    const handlePointerUp = () => {
      setDragState(null)
    }

    window.addEventListener('pointerup', handlePointerUp)
    return () => window.removeEventListener('pointerup', handlePointerUp)
  }, [])

  useKeyboardShortcuts({
    onToday: () => {
      const today = new Date()
      setActiveMonth(toISODate(startOfMonth(today)))
      setSelection({ start: today, end: today })
    },
    onPreviousMonth: () => handleMonthChange(-1),
    onNextMonth: () => handleMonthChange(1),
    onFocusSearch: () => searchInputRef.current?.focus(),
    onClearSelection: () => setSelection(null),
    onShowHelp: () => setShowHelp(true),
  })

  const selectionLabel = selection
    ? isSameDay(selection.start, selection.end)
      ? formatDateLabel(selection.start)
      : `${formatDateLabel(selection.start)} to ${formatDateLabel(selection.end)}`
    : 'No date selected'

  const handleMonthChange = (direction) => {
    const nextDate = new Date(currentMonth)
    nextDate.setMonth(currentMonth.getMonth() + direction)
    setActiveMonth(toISODate(startOfMonth(nextDate)))
  }

  const handleToday = () => {
    const today = new Date()
    setActiveMonth(toISODate(startOfMonth(today)))
    setSelection({ start: today, end: today })
  }

  const handlePointerDown = (day) => {
    setDragState({ anchor: day.date })
    setSelection({ start: day.date, end: day.date })
  }

  const handlePointerEnter = (day) => {
    if (!dragState?.anchor) {
      return
    }

    setSelection({
      start: dragState.anchor <= day.date ? dragState.anchor : day.date,
      end: dragState.anchor <= day.date ? day.date : dragState.anchor,
    })
  }

  const handleDayActivate = (day) => {
    setSelection({ start: day.date, end: day.date })
  }

  const handleExport = () => {
    if (!selection || selectedBookings.length === 0) {
      return
    }

    downloadBookingsCsv(selectedBookings, selection)
  }

  const selectedRangeStats = selection
      ? getDashboardStats({
        monthDate: selection.start,
        visibleBookings: selectedBookings,
        totalRooms: hotel.totalRooms,
        roomTypes: hotel.roomTypes,
        rangeStart: selection.start,
        rangeEnd: selection.end,
      })
    : null

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.18),_transparent_32%),radial-gradient(circle_at_right,_rgba(249,115,22,0.18),_transparent_28%),linear-gradient(180deg,_#08111f_0%,_#0c1728_58%,_#09101b_100%)] text-slate-100">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:90px_90px] opacity-20" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1680px] flex-col px-3 pb-8 sm:px-5 lg:px-8">
        <Navbar hotel={hotel} />

        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState message={error} />
        ) : !data || bookings.length === 0 ? (
          <EmptyState
            title="No bookings found"
            description="StaySight could not find reservation records in public/bookings.json."
          />
        ) : (
          <>
            <StatsCards stats={dashboardStats} />

            <div className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
              <div className="space-y-4">
                <SearchBar
                  ref={searchInputRef}
                  value={searchQuery}
                  onChange={setSearchQuery}
                  resultCount={visibleBookings.length}
                />

                <FiltersBar
                  filters={filters}
                  onFiltersChange={setFilters}
                  options={filterOptions}
                  onReset={() => setFilters(DEFAULT_FILTERS)}
                />

                <section className="rounded-[30px] border border-white/12 bg-white/8 p-4 shadow-[0_24px_80px_rgba(8,15,35,0.45)] backdrop-blur-xl sm:p-5">
                  <div className="flex flex-col gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">
                        Occupancy heatmap
                      </p>
                      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        {formatMonthYear(currentMonth)}
                      </h1>
                      <p className="mt-2 max-w-2xl text-sm text-slate-300/80">
                        Drag across the calendar to inspect overlapping stays, occupancy pressure,
                        and revenue concentration across the month.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToday}
                        className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/15"
                      >
                        Today
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMonthChange(-1)}
                        className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMonthChange(1)}
                        className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
                      >
                        Next
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                    <HeatmapLegend />
                    <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                      <p className="font-medium">Selected window</p>
                      <p className="mt-1 text-cyan-100/80">{selectionLabel}</p>
                    </div>
                  </div>

                  <CalendarGrid
                    days={calendarMetrics.days}
                    selection={selection}
                    hoveredDay={hoveredDay}
                    onHoverDay={setHoveredDay}
                    onPointerDownDay={handlePointerDown}
                    onPointerEnterDay={handlePointerEnter}
                    onActivateDay={handleDayActivate}
                  />
                </section>
              </div>

      <BookingSidebar
        hotel={hotel}
        selection={selection}
        selectionLabel={selectionLabel}
        bookings={sidebarBookings}
        searchQuery={searchQuery}
        showSearchResults={showSearchResults}
        onExport={handleExport}
        onClose={() => setSelection(null)}
        rangeStats={selectedRangeStats}
      />
            </div>
          </>
        )}
      </div>
      <KeyboardShortcutsModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}

export default App
