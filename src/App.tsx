import './App.css'
import { CertificatesSection } from './components/CertificatesSection'
import { ContactSection } from './components/ContactSection'
import { Hero } from './components/Hero'
import { MissionTerminal } from './components/MissionTerminal'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { TrackRecordSection } from './components/TrackRecordSection'
import { PROFILE } from './data/portfolio'

export function App() {
  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ProjectsSection />
        <MissionTerminal />
        <SkillsSection />
        <TrackRecordSection />
        <CertificatesSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <span>React · Vite · Reduced-motion &amp; Keyboard accessible</span>
        </div>
      </footer>
    </div>
  )
}

export default App
