import { usePreferences } from '../context/preferences'
import { useShortcuts } from '../hooks/useShortcuts'
import About from '../components/home/About'
import Contact from '../components/home/Contact'
import Experience from '../components/home/Experience'
import Hero from '../components/home/Hero'
import Projects from '../components/home/Projects'
import Skills from '../components/home/Skills'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'

const scrollTo = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

// Pagina 1: Home con le 5 sezioni (scorciatoie da tastiera 1-5)
export default function HomePage() {
  const { lang } = usePreferences()
  useShortcuts({
    '1': scrollTo('about-me'),
    '2': scrollTo('skills'),
    '3': scrollTo('experience'),
    '4': scrollTo('projects'),
    '5': scrollTo('contact'),
  })
  return (
    <div className="min-h-screen bg-bg font-body text-fg">
      <Navbar />
      <main>
        {/* key={lang}: al cambio lingua la digitazione dell'hero riparte da capo */}
        <Hero key={lang} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
