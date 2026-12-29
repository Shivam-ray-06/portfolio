import { ArrowDownRight, Award, Camera, Cpu, Download, Terminal } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon } from './Icons'

export function Hero() {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-glass-stage">
          <div className="hero-grid">
            <div>
              <div className="hero-identity">
                <div className="portrait-frame">
                  <img
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.name} portrait`}
                    className="portrait-img"
                  />
                </div>

                <div>
                  <div className="hero-badge">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{PROFILE.seeking}</span>
                  </div>
                  <h1 id="hero-heading" className="hero-title">
                    {PROFILE.name}
                  </h1>
                  <p className="hero-role-sub">
                    {PROFILE.roleLine} · {PROFILE.location}
                  </p>
                  <p className="hero-role-sub">{PROFILE.education.minor}</p>
                </div>
              </div>

              <p className="hero-pitch">{PROFILE.pitch}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  <ArrowDownRight size={16} aria-hidden="true" />
                  <span>Explore Projects</span>
                </a>

                <a
                  href={PROFILE.resumePath}
                  download="Shivam_Swastik_Ray_Resume.pdf"
                  className="btn btn-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <aside className="telemetry-panel" aria-label="Candidate snapshot">
              <div className="panel-bar">
                <span>CANDIDATE SNAPSHOT</span>
                <span className="panel-bar-accent">{PROFILE.education.classOf.toUpperCase()}</span>
              </div>
              <div className="telemetry-rows">
                <div className="telemetry-row">
                  <span className="telemetry-key">Degree</span>
                  <span className="telemetry-val">{PROFILE.education.degree}</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">Minor Degree</span>
                  <span className="telemetry-val">Cybersecurity</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">University</span>
                  <span className="telemetry-val">{PROFILE.education.institution}</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">Graduation</span>
                  <span className="telemetry-val">{PROFILE.education.graduation}</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">Location</span>
                  <span className="telemetry-val">{PROFILE.location}</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-key">Focus</span>
                  <span className="telemetry-val">LLM Agents · CV · Security</span>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Editorial Quick-Jump Bento Strip */}
        <nav className="quick-strip" aria-label="Portfolio highlights">
          <a href="#projects" className="quick-tile">
            <div>
              <span className="quick-tile-title">Projects</span>
              <span className="quick-tile-sub">10 projects · interactive</span>
            </div>
            <span className="quick-tile-icon" aria-hidden="true">
              <Cpu size={17} />
            </span>
          </a>

          <a href="#track-record" className="quick-tile">
            <div>
              <span className="quick-tile-title">Hackathons</span>
              <span className="quick-tile-sub">SIH &amp; Paytm · 5 photos</span>
            </div>
            <span className="quick-tile-icon" aria-hidden="true">
              <Camera size={17} />
            </span>
          </a>

          <a href="#certificates" className="quick-tile">
            <div>
              <span className="quick-tile-title">Certificates</span>
              <span className="quick-tile-sub">5 inline previews</span>
            </div>
            <span className="quick-tile-icon" aria-hidden="true">
              <Award size={17} />
            </span>
          </a>

          <a href="#terminal" className="quick-tile">
            <div>
              <span className="quick-tile-title">Console</span>
              <span className="quick-tile-sub">CLI explorer</span>
            </div>
            <span className="quick-tile-icon" aria-hidden="true">
              <Terminal size={17} />
            </span>
          </a>
        </nav>
      </div>
    </section>
  )
}
