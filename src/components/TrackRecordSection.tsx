import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Trophy,
} from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { EXPERIENCE, HACKATHONS, HACKATHON_PHOTOS, PROFILE } from '../data/portfolio'

export function TrackRecordSection() {
  const [slideIdx, setSlideIdx] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const currentSlide = HACKATHON_PHOTOS[slideIdx] ?? HACKATHON_PHOTOS[0]

  const goPrev = () => {
    setSlideIdx((prev) => (prev - 1 + HACKATHON_PHOTOS.length) % HACKATHON_PHOTOS.length)
  }

  const goNext = () => {
    setSlideIdx((prev) => (prev + 1) % HACKATHON_PHOTOS.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const endX = event.changedTouches[0]?.clientX
    if (typeof endX === 'number') {
      const delta = touchStartX.current - endX
      if (delta > 40) goNext()
      else if (delta < -40) goPrev()
    }
    touchStartX.current = null
  }

  return (
    <section id="track-record" className="section" aria-labelledby="track-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Experience &amp; Hackathons</div>
            <h2 id="track-heading" className="section-title">
              Experience, Education &amp; Hackathons
            </h2>
          </div>
          <p className="section-subtitle">
            Applied AI internship, academic track, and on-site hackathon builds from Smart India Hackathon &amp; Paytm AI Hackathon.
          </p>
        </div>

        <div className="track-top-grid">
          <article className="record-card">
            <h3 className="record-card-title">
              <Briefcase size={15} aria-hidden="true" />
              <span>Experience</span>
            </h3>
            {EXPERIENCE.map((item) => (
              <div key={item.role}>
                <h4 className="record-entry-title">
                  {item.role} — {item.organization}
                </h4>
                <div className="record-entry-meta">{item.period}</div>
                <ul className="project-bullets">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>

          <article className="record-card">
            <h3 className="record-card-title">
              <GraduationCap size={15} aria-hidden="true" />
              <span>Education</span>
            </h3>
            <h4 className="record-entry-title">{PROFILE.education.institution}</h4>
            <div className="record-entry-meta">{PROFILE.education.graduation}</div>
            <p className="project-problem">{PROFILE.education.degree}</p>
            <p className="project-problem" style={{ marginTop: '0.3rem' }}>
              {PROFILE.education.minor}
            </p>
          </article>
        </div>

        <div className="hackathon-stack">
          <article className="record-card">
            <h3 className="record-card-title">
              <Trophy size={15} aria-hidden="true" />
              <span>Hackathons</span>
            </h3>
            <ul className="record-list">
              {HACKATHONS.map((hack) => (
                <li key={hack.event} className="record-list-item">
                  <span>{hack.event}</span>
                  <span className="record-outcome">{hack.outcome}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Large Manual Hackathon Photo Gallery */}
          <div
            className="slideshow-card slideshow-card-large"
            role="region"
            aria-roledescription="carousel"
            aria-label="Hackathon photo gallery"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            <div className="slideshow-bar">
              <span className="diagram-heading">
                HACKATHON GALLERY · {slideIdx + 1} / {HACKATHON_PHOTOS.length}
              </span>
              <span className="modal-sub">Use arrows or swipe to browse</span>
            </div>

            <div
              className="slideshow-viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={currentSlide.src}
                alt={currentSlide.alt}
                className="slideshow-img"
              />

              <button
                type="button"
                className="slideshow-nav-btn slideshow-prev"
                onClick={goPrev}
                aria-label="Previous hackathon photo"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="slideshow-nav-btn slideshow-next"
                onClick={goNext}
                aria-label="Next hackathon photo"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="slideshow-footer">
              <div>
                <div className="slideshow-event">{currentSlide.event}</div>
                <p className="slideshow-caption">{currentSlide.caption}</p>
              </div>

              <div className="slideshow-dots" role="group" aria-label="Select hackathon photo">
                {HACKATHON_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    className="slideshow-dot"
                    aria-label={`View photo ${idx + 1}: ${photo.event}`}
                    aria-current={idx === slideIdx ? 'true' : undefined}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
