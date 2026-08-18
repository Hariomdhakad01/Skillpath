import './App.css'
import { CoursesSection } from './components/Courses'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'

const App = () => {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="px-5 py-5 sm:px-8 lg:px-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight">
            Skillpath
          </a>
          <a
            href="#courses"
            className="rounded-[8px] border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-500"
          >
            Browse courses
          </a>
        </nav>
      </header>

      <main>
        <Hero />
        <CoursesSection
          sectionTitle="Courses built for momentum"
          accentColor="#176B5B"
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
