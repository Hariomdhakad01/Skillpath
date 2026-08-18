const CourseSkeleton = () => (
  <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm">
    <div className="h-4 w-24 rounded-full bg-slate-200" />
    <div className="mt-5 h-6 w-4/5 rounded-full bg-slate-200" />
    <div className="mt-4 space-y-2">
      <div className="h-3 rounded-full bg-slate-200" />
      <div className="h-3 w-2/3 rounded-full bg-slate-200" />
    </div>
    <div className="mt-7 flex items-center justify-between">
      <div className="h-7 w-24 rounded-full bg-slate-200" />
      <div className="h-8 w-20 rounded-full bg-slate-200" />
    </div>
  </div>
)

export const Loading = () => (
  <div className="mt-10 grid animate-pulse grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, index) => (
      <CourseSkeleton key={index} />
    ))}
  </div>
)
