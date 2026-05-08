function ErrorState({ message }) {
  return (
    <div className="mt-8 rounded-[32px] border border-rose-300/20 bg-rose-300/10 p-8 text-white shadow-[0_24px_80px_rgba(127,29,29,0.2)] backdrop-blur-xl">
      <p className="text-xs uppercase tracking-[0.35em] text-rose-100/70">Data loading error</p>
      <h2 className="mt-3 text-2xl font-semibold">StaySight could not load booking data</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-rose-50/80">{message}</p>
    </div>
  )
}

export default ErrorState
