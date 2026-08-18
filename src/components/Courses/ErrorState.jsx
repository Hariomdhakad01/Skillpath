export const ErrorState = ({ message, onRetry }) => (
  <div className="mt-10 rounded-[8px] border border-rose-200 bg-white p-8 text-center shadow-sm">
    <h3 className="text-xl font-semibold text-slate-950">
      Courses are taking a moment
    </h3>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
      {message}
    </p>
    <button
      type="button"
      onClick={onRetry}
      className="mt-6 h-11 rounded-[8px] bg-[var(--skillpath-accent)] px-5 text-sm font-semibold text-white transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-emerald-100"
    >
      Retry
    </button>
  </div>
)
