import { formatDateLabel } from './date'

function csvEscape(value) {
  const text = String(value ?? '')
  return `"${text.replaceAll('"', '""')}"`
}

export function downloadBookingsCsv(bookings, selection) {
  const rows = [
    [
      'Guest Name',
      'Room Number',
      'Room Type',
      'Check In',
      'Check Out',
      'Nights',
      'Status',
      'Source',
      'Total Amount',
    ],
    ...bookings.map((booking) => [
      booking.guestName,
      booking.roomNumber,
      booking.roomType,
      formatDateLabel(booking.checkInDate),
      formatDateLabel(booking.checkOutDate),
      booking.nights,
      booking.status,
      booking.source,
      booking.totalAmount,
    ]),
  ]

  const csv = rows.map((row) => row.map(csvEscape).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `staysight-${selection.start.toISOString().slice(0, 10)}-${selection.end
    .toISOString()
    .slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
