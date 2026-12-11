import Approach from './components/Approach.jsx'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import { useTheme } from './hooks/useTheme.js'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to projects
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Projects />
        <Approach />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
