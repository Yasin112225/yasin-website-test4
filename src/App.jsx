import About from './components/About.jsx'
import Approach from './components/Approach.jsx'
import Capabilities from './components/Capabilities.jsx'
import Contact from './components/Contact.jsx'
import Ecosystem from './components/Ecosystem.jsx'
import EcosystemStrip from './components/EcosystemStrip.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Solutions from './components/Solutions.jsx'
import { I18nProvider, useI18n } from './i18n.jsx'

function Site() {
  const { lang } = useI18n()

  return (
    <div key={lang} className="relative min-h-screen bg-ink-950">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-[12px] focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <EcosystemStrip />
        <About />
        <Ecosystem />
        <Capabilities />
        <Solutions />
        <Projects />
        <Approach />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <Site />
    </I18nProvider>
  )
}
