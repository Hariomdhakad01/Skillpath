# Skillpath Note

This project is organized around the assignment sections:

- `src/components/Hero` contains the landing page hero.
- `src/components/Courses` contains the live course component.
- `src/components/Courses/api.js` handles the two GET API calls.
- `src/components/Courses/Loading.jsx` shows skeleton loaders.
- `src/components/Courses/ErrorState.jsx` shows the retryable error state.
- `src/components/Courses/EmptyState.jsx` covers empty and no-match states.
- `src/components/Courses/CourseCard.jsx` renders each course card.
- `src/components/Footer` contains the footer.
- `src/framer/SkillpathCourses.jsx` exposes the course component with two Framer property controls: title and accent color.

Course data is never hardcoded. Prices are converted from paise or cents before display, and the course grid still renders if the country-code request fails.
