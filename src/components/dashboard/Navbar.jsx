import { FaBedPulse } from 'react-icons/fa6'

function Navbar({ hotel }) {
  return (
    <header className="sticky top-0 z-20 -mx-3 border-b border-white/10 bg-slate-950/45 px-3 py-4 backdrop-blur-xl sm:-mx-5 sm:px-5 lg:-mx-8 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/12 text-cyan-100 shadow-[0_14px_32px_rgba(34,211,238,0.18)]">
            <FaBedPulse className="text-xl" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.38em] text-cyan-200/70">StaySight</p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-white">{hotel.name}</h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-slate-300/80">
          <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2">
            {hotel.city}
          </div>
          <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2">
            {hotel.totalRooms} rooms
          </div>
          <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2">
            Press <span className="font-semibold text-white">T</span> for today,{' '}
            <span className="font-semibold text-white">/</span> for search
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
