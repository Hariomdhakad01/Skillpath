# Skillpath — Learning Platform

A responsive learning-platform landing page built as part of a **Junior Developer assignment**.

The project focuses on consuming live API data, handling different UI states, implementing correct currency-based pricing, and creating a clean responsive interface.

## 🚀 Live Demo

[Add your deployed Framer / application URL here]

## 📌 Overview

**Skillpath** is a fictional learning platform designed with a simple, modern landing page experience.

The page contains three primary sections:

* **Hero Section** — Platform introduction with a call-to-action.
* **Courses Section** — Dynamically fetches live course data from the provided API.
* **Footer** — Navigation links and copyright information.

The courses section is the core of the project and demonstrates real API integration and robust frontend state handling.

## ✨ Features

* Dynamic course data fetched from a live API
* Supports variable course counts
* Country-based currency selection
* Correct conversion from smallest currency units
* Indian Rupee (`INR`) pricing for `IN`
* US Dollar (`USD`) pricing for `US`
* Loading state while API requests are in progress
* Error state with retry functionality
* Empty state when no courses are returned
* Responsive course grid
* Two-line course description truncation
* Clean and reusable course cards
* Responsive design for desktop, tablet and mobile

## 🔌 API Integration

The project uses the API provided for the assignment:

**Base URL**

`https://syncsphere-hiv6.onrender.com`

### Course Data

```http
GET /assignment/course-data
```

Returns an array containing 5–10 courses. The number of courses can change between requests.

Example:

```json
{
  "courseName": "How To YouTube",
  "courseCode": "how-to-youtube",
  "description": "From concept to creation, learn how to build, grow, and monetize a YouTube channel using practical systems and real-world execution.",
  "mainCategory": "Content Creation",
  "shortCourse": "YouTube",
  "courseType": "Original",
  "pricePaise": 199900,
  "priceUsdCents": 3999,
  "mangoId": "a1b2c3d4e5f6789012345678",
  "refundable": true
}
```

### Country Code

```http
GET /assignment/country-code
```

Returns the country code used to determine which price should be displayed.

Example:

```json
{
  "country_code": "IN"
}
```

or:

```json
{
  "country_code": "US"
}
```

## 💰 Currency Logic

The displayed price depends on the country returned by the country-code API.

### India

When:

```text
country_code = IN
```

the application uses:

```text
pricePaise
```

Since the API provides the amount in **paise**, the value is divided by `100`.

Example:

```text
199900 paise
÷ 100
= ₹1,999
```

### United States

When:

```text
country_code = US
```

the application uses:

```text
priceUsdCents
```

Since the API provides the amount in **US cents**, the value is divided by `100`.

Example:

```text
3999 cents
÷ 100
= $39.99
```

This prevents incorrectly displaying values such as `₹1,99,900` when the API actually represents `₹1,999`.

## 🧩 Course Card

Each course card displays:

1. Course name
2. Course description
3. Formatted price
4. Main category

The course description is limited to **two lines** to keep the card layout clean and consistent.

The application does not assume a fixed number of courses and dynamically renders the API response.

## 🔄 UI States

### Loading

While the API requests are being processed, the user sees a dedicated loading state instead of a blank section.

### Error

If the API fails or returns an unsuccessful response, an error message is displayed along with a **Retry** action.

### Empty

If the API successfully responds but returns no courses, the application displays an appropriate empty state instead of rendering an empty grid.

## 🛠️ Technologies

* React
* JavaScript
* Framer
* REST APIs
* Fetch API
* Responsive UI
* ESLint

## 📁 Project Structure

```text
src/
├── components/
│   ├── Hero
│   ├── CourseCard
│   ├── CourseGrid
│   ├── LoadingState
│   ├── ErrorState
│   └── EmptyState
│
├── services/
│   └── api
│
├── utils/
│   └── priceFormatter
│
└── App
```

> The exact folder structure may vary depending on the final Framer/React implementation.

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate into the project

```bash
cd skillpath
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local development URL shown in the terminal.

## 🧪 Error Handling Strategy

The application treats API failures as expected runtime conditions rather than assuming the API will always be available.

The request flow is:

```text
Page Load
   ↓
Fetch Course Data
   ↓
Fetch Country Code
   ↓
Validate Responses
   ↓
Format Currency
   ↓
Render Courses
```

If either request fails:

```text
API Failure
     ↓
Error State
     ↓
Retry
     ↓
Fetch Again
```

## 📱 Responsive Design

The interface is designed to work across:

* Desktop
* Tablet
* Mobile

The course grid adapts to the available screen width, while course cards maintain readable spacing and consistent content presentation.

## 🎯 Assignment Focus

The implementation prioritizes:

* Functional API integration
* Reliable state handling
* Correct currency calculations
* Dynamic rendering
* Readable code
* Responsive design
* Simple and maintainable UI

The design intentionally avoids unnecessary complexity so that the API-driven course section remains the primary focus.

## 📝 Development Notes

A conscious decision was made to keep the implementation simple and reliable rather than adding unnecessary interactions.

The course data is completely dynamic and is never hardcoded. The application also handles the possibility of a flaky API, changing course counts, empty responses and different country-based pricing.

For the additional course information, `mainCategory` was selected because it provides useful context to a learner when browsing courses.

## 👨‍💻 Author

**Hariom Dhakad**

Full Stack Developer | React | Node.js | MongoDB | AI

---

⭐ Built with a focus on clean frontend architecture, API reliability and a simple user experience.
