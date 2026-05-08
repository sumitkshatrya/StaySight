function EmptyState({ title, description, compact = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[28px] border border-dashed border-white/14 bg-slate-950/35 text-center ${
        compact ? 'min-h-56 p-6' : 'min-h-[50vh] p-10'
      }`}
    >
      <div className="h-14 w-14 rounded-2xl border border-white/10 bg-white/8" />
      <h2 className="mt-5 text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-300/75">{description}</p>
    </div>
  )
}

export default EmptyState
