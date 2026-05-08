const DATE_LABEL = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const MONTH_LABEL = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
})

const DAY_NUMBER = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
})

export function parseISODate(value) {
  return new Date(`${value}T00:00:00`)
}

export function toISODate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`
}

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function addDays(date, amount) {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return startOfDay(next)
}

export function differenceInDays(startDate, endDate) {
  const milliseconds = startOfDay(endDate).getTime() - startOfDay(startDate).getTime()
  return Math.round(milliseconds / 86400000)
}

export function isSameDay(firstDate, secondDate) {
  return toISODate(firstDate) === toISODate(secondDate)
}

export function formatDateLabel(date) {
  return DATE_LABEL.format(date)
}

export function formatMonthYear(date) {
  return MONTH_LABEL.format(date)
}

export function formatShortDayNumber(date) {
  return DAY_NUMBER.format(date)
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getCalendarStart(date) {
  const firstDay = startOfMonth(date)
  return addDays(firstDay, -firstDay.getDay())
}

export function getCalendarDays(date) {
  const start = getCalendarStart(date)
  return Array.from({ length: 42 }, (_, index) => addDays(start, index))
}

export function clampMonthStart(date) {
  return startOfMonth(new Date(date.getFullYear(), date.getMonth(), 1))
}

export function getRangeDays(startDate, endDate) {
  const totalDays = differenceInDays(startDate, endDate)
  return Array.from({ length: totalDays + 1 }, (_, index) => addDays(startDate, index))
}

export function isDateWithinRange(date, rangeStart, rangeEnd) {
  const current = startOfDay(date).getTime()
  return current >= startOfDay(rangeStart).getTime() && current <= startOfDay(rangeEnd).getTime()
}
