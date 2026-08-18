const API_BASE_URL = 'https://syncsphere-hiv6.onrender.com'

const COURSE_ENDPOINT = `${API_BASE_URL}/assignment/course-data`
const COUNTRY_ENDPOINT = `${API_BASE_URL}/assignment/country-code`

const fetchJson = async (url, signal) => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`)
  }

  return response.json()
}

export const fetchCourseData = (signal) => fetchJson(COURSE_ENDPOINT, signal)

export const fetchCountryCode = (signal) => fetchJson(COUNTRY_ENDPOINT, signal)
