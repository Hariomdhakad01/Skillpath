import { useEffect, useMemo, useState } from 'react'
import { fetchCountryCode, fetchCourseData } from './api'
import { CourseCard } from './CourseCard'
import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'
import { Loading } from './Loading'
import { getFallbackCountry, getPriceValue } from './price'

export const CoursesSection = ({
  sectionTitle = 'Courses built for momentum',
  accentColor = '#176B5B',
}) => {
  const [courses, setCourses] = useState([])
  const [countryCode, setCountryCode] = useState(getFallbackCountry)
  const [countryNotice, setCountryNotice] = useState('')
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadCourses = async () => {
      setStatus('loading')
      setErrorMessage('')
      setCountryNotice('')

      const [courseResult, countryResult] = await Promise.allSettled([
        fetchCourseData(controller.signal),
        fetchCountryCode(controller.signal),
      ])

      if (controller.signal.aborted) {
        return
      }

      if (courseResult.status === 'rejected') {
        setCourses([])
        setStatus('error')
        setErrorMessage('We could not load courses right now. Please try again.')
        return
      }

      if (!Array.isArray(courseResult.value)) {
        setCourses([])
        setStatus('error')
        setErrorMessage('The courses response was not in the expected format.')
        return
      }

      const fallbackCountry = getFallbackCountry()
      let nextCountryCode = fallbackCountry

      if (
        countryResult.status === 'fulfilled' &&
        ['IN', 'US'].includes(countryResult.value?.country_code)
      ) {
        nextCountryCode = countryResult.value.country_code
      } else {
        setCountryNotice(
          `Showing ${fallbackCountry === 'US' ? 'USD' : 'INR'} prices while location is unavailable.`
        )
      }

      setCountryCode(nextCountryCode)
      setCourses(courseResult.value)
      setStatus('success')
    }

    loadCourses().catch((error) => {
      if (!controller.signal.aborted) {
        setCourses([])
        setStatus('error')
        setErrorMessage(error.message || 'Something went wrong.')
      }
    })

    return () => controller.abort()
  }, [retryCount])

  const visibleCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    const filteredCourses = courses.filter((course) => {
      if (!query) {
        return true
      }

      return [course.courseName, course.description, course.mainCategory]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    })

    if (sortOrder === 'price-low') {
      return [...filteredCourses].sort(
        (firstCourse, secondCourse) =>
          getPriceValue(firstCourse, countryCode) -
          getPriceValue(secondCourse, countryCode)
      )
    }

    if (sortOrder === 'price-high') {
      return [...filteredCourses].sort(
        (firstCourse, secondCourse) =>
          getPriceValue(secondCourse, countryCode) -
          getPriceValue(firstCourse, countryCode)
      )
    }

    return filteredCourses
  }, [countryCode, courses, searchTerm, sortOrder])

  return (
    <section
      id="courses"
      className="border-y border-slate-200 bg-[#F7FAF8] px-5 py-20 sm:px-8 lg:px-10"
      style={{ '--skillpath-accent': accentColor }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--skillpath-accent)]">
              Live courses
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {sectionTitle}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              A focused catalogue that updates from the assignment API and keeps
              prices matched to the learner location.
            </p>
          </div>

          <div className="grid w-full gap-3 sm:grid-cols-[1fr_180px] lg:w-[520px]">
            <label className="sr-only" htmlFor="course-search">
              Search courses
            </label>
            <input
              id="course-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search courses"
              className="h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-[var(--skillpath-accent)] focus:ring-4 focus:ring-emerald-100"
            />

            <label className="sr-only" htmlFor="course-sort">
              Sort courses
            </label>
            <select
              id="course-sort"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className="h-12 rounded-[8px] border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 outline-none transition focus:border-[var(--skillpath-accent)] focus:ring-4 focus:ring-emerald-100"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
        </div>

        {countryNotice ? (
          <div className="mt-6 rounded-[8px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {countryNotice}
          </div>
        ) : null}

        {status === 'loading' ? <Loading /> : null}

        {status === 'error' ? (
          <ErrorState
            message={errorMessage}
            onRetry={() => setRetryCount((count) => count + 1)}
          />
        ) : null}

        {status === 'success' && courses.length === 0 ? (
          <EmptyState
            title="No courses available"
            message="Check back soon for the next Skillpath release."
          />
        ) : null}

        {status === 'success' && courses.length > 0 ? (
          <>
            {visibleCourses.length === 0 ? (
              <EmptyState
                title="No matching courses"
                message="Try a different search term."
              />
            ) : (
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCourses.map((course) => (
                  <CourseCard
                    key={course.mangoId || course.courseCode}
                    course={course}
                    countryCode={countryCode}
                  />
                ))}
              </div>
            )}
          </>
        ) : null}
      </div>
    </section>
  )
}
