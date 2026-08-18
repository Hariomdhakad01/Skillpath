import { formatPrice } from './price'

export const CourseCard = ({ course, countryCode }) => (
  <article className="flex min-h-[260px] flex-col rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
    <div className="flex min-h-7 flex-wrap items-center gap-2">
      <span className="rounded-full bg-[#EDF7F4] px-3 py-1 text-xs font-semibold text-[#176B5B]">
        {course.mainCategory || 'Learning'}
      </span>
      {course.refundable ? (
        <span className="rounded-full bg-[#FFF2DE] px-3 py-1 text-xs font-semibold text-[#A45D00]">
          Refundable
        </span>
      ) : null}
    </div>

    <h3 className="mt-5 text-xl font-semibold leading-tight text-slate-950">
      {course.courseName}
    </h3>
    <p className="course-description mt-3 text-sm leading-6 text-slate-600">
      {course.description}
    </p>

    <div className="mt-auto flex items-end justify-between gap-4 pt-7">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          Price
        </p>
        <p className="mt-1 text-2xl font-semibold text-slate-950">
          {formatPrice(course, countryCode)}
        </p>
      </div>
      <span className="shrink-0 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
        {course.shortCourse || course.courseType || 'Course'}
      </span>
    </div>
  </article>
)
