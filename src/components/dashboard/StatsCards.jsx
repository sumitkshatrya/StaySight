import { FaArrowTrendUp, FaBed, FaMoneyBillWave, FaUsersViewfinder } from 'react-icons/fa6'
import { formatCurrency } from '../../utils/date'

const ICONS = {
  occupancyRate: FaBed,
  revenue: FaMoneyBillWave,
  activeBookings: FaUsersViewfinder,
  topRoomType: FaArrowTrendUp,
}

function StatsCards({ stats }) {
  const cards = [
    {
      key: 'occupancyRate',
      label: 'Occupancy',
      value: `${stats.occupancyRate}%`,
      accent: 'from-cyan-300/35 to-teal-300/10',
    },
    {
      key: 'revenue',
      label: 'Revenue',
      value: formatCurrency(stats.revenue),
      accent: 'from-orange-300/30 to-amber-300/10',
    },
    {
      key: 'activeBookings',
      label: 'Active bookings',
      value: stats.activeBookings,
      accent: 'from-fuchsia-300/25 to-transparent',
    },
    {
      key: 'topRoomType',
      label: 'Most booked type',
      value: stats.topRoomType,
      accent: 'from-emerald-300/28 to-transparent',
    },
  ]

  return (
    <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = ICONS[card.key]
        return (
          <article
            key={card.key}
            className={`relative overflow-hidden rounded-[28px] border border-white/12 bg-slate-950/50 p-5 shadow-[0_24px_80px_rgba(8,15,35,0.45)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.accent}`} />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-cyan-100">
                <Icon />
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.35em] text-slate-400">{card.label}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">{card.value}</h2>
            </div>
          </article>
        )
      })}
    </section>
  )
}

export default StatsCards
