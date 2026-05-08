import { useEffect, useState } from 'react'
import { parseBookingRecord } from '../utils/occupancy'

const DEFAULT_HOTEL = {
  name: 'StaySight Hotel',
  city: 'Bengaluru, India',
  totalRooms: 48,
  roomTypes: {
    'Deluxe King': 16,
    'Deluxe Twin': 10,
    'Executive Suite': 8,
    'Garden Studio': 6,
    'Family Loft': 8,
  },
}

export function useBookingsData() {
  const [state, setState] = useState({
    data: null,
    bookings: [],
    hotel: DEFAULT_HOTEL,
    loading: true,
    error: '',
  })

  useEffect(() => {
    let active = true

    async function load() {
      try {
        setState((current) => ({ ...current, loading: true, error: '' }))
        const response = await fetch('/bookings.json')

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const payload = await response.json()
        const hotel = payload.hotel ?? DEFAULT_HOTEL
        const rawBookings = Array.isArray(payload) ? payload : payload.bookings ?? []
        const bookings = rawBookings.map(parseBookingRecord)

        if (!active) {
          return
        }

        setState({
          data: payload,
          bookings,
          hotel: {
            ...DEFAULT_HOTEL,
            ...hotel,
            roomTypes: hotel.roomTypes ?? DEFAULT_HOTEL.roomTypes,
          },
          loading: false,
          error: '',
        })
      } catch (caughtError) {
        if (!active) {
          return
        }

        setState((current) => ({
          ...current,
          loading: false,
          error: caughtError instanceof Error ? caughtError.message : 'Unknown error',
        }))
      }
    }

    load()
    return () => {
      active = false
    }
  }, [])

  return state
}
