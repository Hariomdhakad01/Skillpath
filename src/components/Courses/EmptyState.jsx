export const EmptyState = ({ title, message }) => (
  <div className="mt-10 rounded-[8px] border border-slate-200 bg-white p-8 text-center shadow-sm">
    <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
    <p className="mt-3 text-sm leading-6 text-slate-600">{message}</p>
  </div>
)
