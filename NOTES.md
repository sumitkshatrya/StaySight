# StaySight Architecture Notes

## Why the app is structured this way

The dashboard is split into focused UI layers so the expensive logic stays centralized and reusable:

- `useBookingsData` owns async loading from `fetch('/bookings.json')`, normalization, and error handling.
- `utils/date.js` contains all calendar math so the UI does not carry date logic.
- `utils/occupancy.js` owns occupancy derivation, overlap checks, dashboard stats, and filter option extraction.
- Presentational components stay mostly stateless and receive already-shaped data.

## Occupancy model

The most important behavior is the room-night calculation:

- each booking contributes nights from `checkIn` inclusive to `checkOut` exclusive
- cancelled reservations are excluded from occupancy math
- occupancy is calculated per day using unique room numbers
- revenue is spread nightly so cross-range and cross-month stats remain proportional

## State decisions

App-level state coordinates:

- active month
- selected filters
- search query
- drag selection range
- hovered day tooltip state

Local storage persistence is intentionally limited to month and filters to preserve continuity without making the UI feel sticky in a surprising way.

## Interaction design choices

- Drag selection uses native pointer events rather than a library to keep the interaction lightweight.
- The sidebar becomes a mobile bottom sheet so the calendar remains the primary surface on small screens.
- Keyboard shortcuts support common analyst workflows without requiring a command palette dependency.

## Tradeoffs

- The sample dataset is static and meant for product demonstration, not pagination-scale benchmarking.
- Tooltip placement is optimized for desktop. On mobile, the bottom-sheet details panel becomes the main drilldown path.
- The app is written in JSX instead of TypeScript to match the current repository setup, but the utilities are kept small and explicit so a future TS migration stays straightforward.
