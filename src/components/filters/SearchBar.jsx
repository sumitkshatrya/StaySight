import { forwardRef } from 'react'
import { FaMagnifyingGlass } from 'react-icons/fa6'

const SearchBar = forwardRef(function SearchBar({ value, onChange, resultCount }, ref) {
  return (
    <section className="rounded-[28px] border border-white/12 bg-white/8 p-4 shadow-[0_24px_80px_rgba(8,15,35,0.4)] backdrop-blur-xl">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <label className="relative block flex-1">
          <FaMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            ref={ref}
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search guest name or room number"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/55 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/45"
          />
        </label>
        <div className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-slate-300/85">
          {resultCount} matching bookings
        </div>
      </div>
    </section>
  )
})

export default SearchBar
