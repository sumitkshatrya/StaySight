function LoadingSkeleton() {
  return (
    <div className="mt-6 animate-pulse space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-36 rounded-[28px] border border-white/10 bg-white/8" />
        ))}
      </div>
      <div className="h-24 rounded-[28px] border border-white/10 bg-white/8" />
      <div className="h-24 rounded-[28px] border border-white/10 bg-white/8" />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="h-[720px] rounded-[32px] border border-white/10 bg-white/8" />
        <div className="h-[720px] rounded-[32px] border border-white/10 bg-white/8" />
      </div>
    </div>
  )
}

export default LoadingSkeleton
