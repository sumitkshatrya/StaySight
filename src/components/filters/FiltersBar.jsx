function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="flex min-w-[180px] flex-1 flex-col gap-2 text-sm text-slate-300/85">
      <span className="text-xs uppercase tracking-[0.28em] text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-white outline-none transition focus:border-cyan-300/45"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function FiltersBar({ filters, onFiltersChange, options, onReset }) {
  return (
    <section className="rounded-[28px] border border-white/12 bg-white/8 p-4 shadow-[0_24px_80px_rgba(8,15,35,0.4)] backdrop-blur-xl">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:flex-wrap">
        <FilterSelect
          label="Room type"
          value={filters.roomType}
          options={options.roomTypes}
          onChange={(roomType) => onFiltersChange((current) => ({ ...current, roomType }))}
        />
        <FilterSelect
          label="Booking status"
          value={filters.status}
          options={options.statuses}
          onChange={(status) => onFiltersChange((current) => ({ ...current, status }))}
        />
        <FilterSelect
          label="Booking source"
          value={filters.source}
          options={options.sources}
          onChange={(source) => onFiltersChange((current) => ({ ...current, source }))}
        />
        <FilterSelect
          label="No. of nights"
          value={filters.nights}
          options={options.nights}
          onChange={(nights) => onFiltersChange((current) => ({ ...current, nights }))}
        />

        <button
          type="button"
          onClick={onReset}
          className="rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-white/20 hover:bg-white/10"
        >
          Reset filters
        </button>
      </div>
    </section>
  )
}

export default FiltersBar
