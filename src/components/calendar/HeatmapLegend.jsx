function HeatmapLegend() {
  const levels = [
    { label: 'Low', className: 'from-slate-900/95 to-slate-800/95' },
    { label: 'Warm', className: 'from-emerald-300/80 to-cyan-300/80' },
    { label: 'Busy', className: 'from-amber-300/85 to-orange-400/85' },
    { label: 'Peak', className: 'from-orange-400/90 to-rose-500/90' },
  ]

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Heatmap scale</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {levels.map((level) => (
          <div key={level.label} className="flex items-center gap-2 text-sm text-slate-300/90">
            <span className={`h-4 w-10 rounded-full bg-gradient-to-r ${level.className}`} />
            {level.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HeatmapLegend
