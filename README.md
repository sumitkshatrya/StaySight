# StaySight

StaySight is a premium hotel booking occupancy dashboard built with React, Vite, and Tailwind CSS. It visualizes room-night utilization as a custom heatmap calendar, supports drag-to-select date ranges, and gives front-desk teams a fast way to inspect reservation overlap, revenue pressure, and booking mix.

## Features

- Async booking data loading from `public/bookings.json`
- Custom month-view occupancy heatmap with dimmed adjacent-month dates
- Drag-to-select range interaction with forward and backward selection
- Desktop sidebar and mobile bottom-sheet booking details panel
- Dashboard analytics cards for occupancy, revenue, active bookings, and top room type
- Dynamic filters for room type, booking status, and booking source
- Guest search with highlighted matches in the details panel
- Hover tooltip for daily occupancy, revenue, and booking count
- CSV export for bookings overlapping the selected range
- Local persistence for the last viewed month and selected filters
- Keyboard shortcuts:
  - `T` jumps to today
  - `/` focuses guest search
  - `ArrowLeft` and `ArrowRight` move months
  - `Esc` clears the current selection

## Setup

```bash
npm install
npm run dev
```

Open the local Vite URL in your browser to view the dashboard.

## Data Shape

`public/bookings.json` supports either a plain bookings array or an object with hotel metadata:

```json
{
  "hotel": {
    "name": "StaySight Grand Exchange",
    "city": "Bengaluru, India",
    "totalRooms": 48,
    "roomTypes": {
      "Deluxe King": 16
    }
  },
  "bookings": [
    {
      "id": "BK-1001",
      "guestName": "Ava Patel",
      "roomNumber": "101",
      "roomType": "Deluxe King",
      "checkIn": "2026-05-01",
      "checkOut": "2026-05-04",
      "status": "Confirmed",
      "source": "Direct",
      "totalAmount": 870
    }
  ]
}
```

Occupancy logic follows hotel-night semantics:

- `checkIn` is inclusive
- `checkOut` is exclusive
- cancelled bookings do not count toward occupancy

## Scripts

- `npm run dev` starts the Vite dev server
- `npm run build` creates the production build
- `npm run lint` runs ESLint

## Project Structure

```bash
src/
├── components/
│   ├── booking/
│   ├── calendar/
│   ├── dashboard/
│   ├── filters/
│   └── ui/
├── hooks/
├── pages/
├── utils/
├── App.jsx
└── main.jsx
```
