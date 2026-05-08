import {
  addDays,
  differenceInDays,
  endOfMonth,
  formatDateLabel,
  getCalendarDays,
  parseISODate,
  startOfMonth,
  toISODate,
} from './date'

export function parseBookingRecord(record) {
  const checkInDate = parseISODate(record.checkIn)
  const checkOutDate = parseISODate(record.checkOut)

  const nights = differenceInDays(checkInDate, checkOutDate)
  const isCancelled = String(record.status).toLowerCase() === 'cancelled'

  return {
    ...record,
    checkInDate,
    checkOutDate,
    nights,
    isCancelled,

    // Normalize numeric fields so downstream aggregation works consistently on all devices.
    totalAmount: Number(record.totalAmount) || 0,
    roomNumber: String(record.roomNumber),
    roomType: String(record.roomType),
    status: String(record.status),
    source: String(record.source),
  }
}


export function getBookingFilterOptions(bookings, hotel) {
  const roomTypes = new Set(bookings.map((booking) => booking.roomType))
  const statuses = new Set(bookings.map((booking) => booking.status))
  const sources = new Set(bookings.map((booking) => booking.source))

  Object.keys(hotel.roomTypes ?? {}).forEach((type) => roomTypes.add(type))

  return {
    roomTypes: [{ value: 'all', label: 'All room types' }, ...Array.from(roomTypes).sort().map((value) => ({ value, label: value }))],
    statuses: [{ value: 'all', label: 'All statuses' }, ...Array.from(statuses).sort().map((value) => ({ value, label: value }))],
    sources: [{ value: 'all', label: 'All sources' }, ...Array.from(sources).sort().map((value) => ({ value, label: value }))],
    nights: [
      { value: 'all', label: 'All nights' },
      { value: '1', label: '1 night' },
      { value: '2-3', label: '2-3 nights' },
      { value: '4-7', label: '4-7 nights' },
      { value: '8+', label: '8+ nights' },
    ],
  }
}

export function deriveVisibleBookings(bookings, filters, searchQuery) {
  const normalizedSearch = searchQuery.trim().toLowerCase()

  return bookings.filter((booking) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      booking.guestName.toLowerCase().includes(normalizedSearch) ||
      booking.roomNumber.toLowerCase().includes(normalizedSearch)

    // If there's an active search, prioritize it over other filters
    if (normalizedSearch.length > 0) {
      return matchesSearch
    }

    // Otherwise apply all filters
    const matchesRoomType = filters.roomType === 'all' || booking.roomType === filters.roomType
    const matchesStatus = filters.status === 'all' || booking.status === filters.status
    const matchesSource = filters.source === 'all' || booking.source === filters.source
    const matchesNights = filters.nights === 'all' || matchesNightFilter(booking.nights, filters.nights)

    return matchesRoomType && matchesStatus && matchesSource && matchesNights
  })
}

function matchesNightFilter(nights, filter) {
  if (filter === 'all') return true
  if (filter === '1') return nights === 1
  if (filter === '2-3') return nights >= 2 && nights <= 3
  if (filter === '4-7') return nights >= 4 && nights <= 7
  if (filter === '8+') return nights >= 8
  return false
}

export function getOccupancyTimeline(bookings) {
  const timeline = new Map()

  bookings.forEach((booking) => {
    if (booking.isCancelled) {
      return
    }

    const nightlyRevenue = booking.nights > 0 ? booking.totalAmount / booking.nights : 0
    for (let cursor = booking.checkInDate; cursor < booking.checkOutDate; cursor = addDays(cursor, 1)) {
      const iso = toISODate(cursor)
      const current = timeline.get(iso) ?? {
        bookingIds: [],
        occupiedRooms: new Set(),
        revenue: 0,
      }

      current.bookingIds.push(booking.id)
      current.occupiedRooms.add(booking.roomNumber)
      current.revenue += nightlyRevenue
      timeline.set(iso, current)
    }
  })

  return timeline
}

export function getCalendarMetrics({ monthDate, occupancyTimeline, totalRooms }) {
  const monthStart = startOfMonth(monthDate)
  const month = monthStart.getMonth()
  const year = monthStart.getFullYear()
  const todayIso = toISODate(new Date())

  const days = getCalendarDays(monthStart).map((date) => {
    const iso = toISODate(date)
    const timelineEntry = occupancyTimeline.get(iso)
    const occupiedRooms = timelineEntry ? timelineEntry.occupiedRooms.size : 0
    const bookingCount = timelineEntry ? timelineEntry.bookingIds.length : 0
    const occupancyRate = totalRooms > 0 ? occupiedRooms / totalRooms : 0

    return {
      date,
      iso,
      label: formatDateLabel(date),
      isCurrentMonth: date.getMonth() === month && date.getFullYear() === year,
      isToday: iso === todayIso,
      occupiedRooms,
      bookingCount,
      occupancyRate,
      revenue: timelineEntry ? timelineEntry.revenue : 0,
    }
  })

  return { days }
}

export function getBookingsForRange(bookings, startDate, endDate) {
  const rangeStart = startDate
  const rangeEndExclusive = addDays(endDate, 1)

  return bookings
    .filter((booking) => booking.checkInDate < rangeEndExclusive && booking.checkOutDate > rangeStart)
    .sort((first, second) => first.checkInDate - second.checkInDate)
}

export function getDashboardStats({
  monthDate,
  visibleBookings,
  totalRooms,
  roomTypes,
  rangeStart,
  rangeEnd,
}) {
  const periodStart = rangeStart ?? startOfMonth(monthDate)
  const periodEnd = rangeEnd ?? endOfMonth(monthDate)
  const activeBookings = visibleBookings.filter(
    (booking) =>
      !booking.isCancelled &&
      booking.checkInDate < addDays(periodEnd, 1) &&
      booking.checkOutDate > periodStart,
  )

  let occupiedRoomNights = 0
  let revenue = 0
  const roomTypeCounts = new Map()
  const totalPeriodDays = differenceInDays(periodStart, addDays(periodEnd, 1))

  activeBookings.forEach((booking) => {
    const overlapStart = booking.checkInDate > periodStart ? booking.checkInDate : periodStart
    const overlapEnd = booking.checkOutDate < addDays(periodEnd, 1) ? booking.checkOutDate : addDays(periodEnd, 1)
    const overlapNights = Math.max(differenceInDays(overlapStart, overlapEnd), 0)
    occupiedRoomNights += overlapNights
    revenue += booking.nights > 0 ? (booking.totalAmount / booking.nights) * overlapNights : 0
    roomTypeCounts.set(booking.roomType, (roomTypeCounts.get(booking.roomType) ?? 0) + 1)
  })

  const occupancyRate =
    totalRooms > 0 && totalPeriodDays > 0
      ? Math.round((occupiedRoomNights / (totalRooms * totalPeriodDays)) * 100)
      : 0

  const topRoomType =
    Array.from(roomTypeCounts.entries()).sort((first, second) => second[1] - first[1])[0]?.[0] ??
    Object.keys(roomTypes ?? {})[0] ??
    'N/A'

  return {
    occupancyRate,
    revenue: Math.round(revenue),
    activeBookings: activeBookings.length,
    topRoomType,
  }
}
