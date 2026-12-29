import { ChevronLeft, ChevronRight, Eye, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CERTIFICATES, type CertificateItem } from '../data/portfolio'

export function CertificatesSection() {
  const [activeCertIdx, setActiveCertIdx] = useState<number | null>(null)
  const activeCert: CertificateItem | null =
    activeCertIdx !== null ? CERTIFICATES[activeCertIdx] ?? null : null

  useEffect(() => {
    if (activeCertIdx === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCertIdx(null)
      } else if (event.key === 'ArrowLeft') {
        setActiveCertIdx((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length,
        )
      } else if (event.key === 'ArrowRight') {
        setActiveCertIdx((prev) =>
          prev === null ? null : (prev + 1) % CERTIFICATES.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeCertIdx])

  return (
    <section id="certificates" className="section" aria-labelledby="certificates-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Verified Credentials</div>
            <h2 id="certificates-heading" className="section-title">
              Tech &amp; Hackathon Certificates
            </h2>
          </div>
          <p className="section-subtitle">
            Click any certificate below to inspect it directly inside the portfolio — no file download required.
          </p>
        </div>

        <div className="cert-grid">
          {CERTIFICATES.map((cert, idx) => (
            <article key={cert.id} className="cert-card">
              <button
                type="button"
                className="cert-thumb-btn"
                onClick={() => setActiveCertIdx(idx)}
                aria-label={`View ${cert.title} inside portfolio`}
              >
                <img
                  src={cert.imageSrc}
                  alt={`${cert.title} certificate preview`}
                  className="cert-thumb-img"
                  loading="lazy"
                />
                <span className="cert-thumb-overlay">
                  <span className="cert-view-pill">
                    <Eye size={13} aria-hidden="true" />
                    <span>Inspect Certificate</span>
                  </span>
                </span>
              </button>

              <div className="cert-body">
                <div className="cert-meta-row">
                  <span className="cert-cat-pill">{cert.category}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-highlights">{cert.highlights}</p>

                <button
                  type="button"
                  className="cert-open-btn"
                  onClick={() => setActiveCertIdx(idx)}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>View In Portfolio</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Inline Certificate Lightbox Viewer (zero download) */}
      {activeCert && activeCertIdx !== null && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveCertIdx(null)
            }
          }}
        >
          <div className="modal-card">
            <div className="modal-head">
              <div>
                <h3 id="cert-modal-title" className="modal-title">
                  {activeCert.title}
                </h3>
                <div className="modal-sub">
                  {activeCert.issuer} · {activeCert.date}
                  {activeCert.verificationCode ? ` · Code: ${activeCert.verificationCode}` : ''}
                </div>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveCertIdx(null)}
                aria-label="Close certificate viewer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="modal-img-wrap">
              <img
                src={activeCert.imageSrc}
                alt={activeCert.title}
                className="modal-cert-img"
              />
            </div>

            <div className="modal-foot">
              <span className="modal-sub">
                Certificate {activeCertIdx + 1} of {CERTIFICATES.length} · {activeCert.highlights}
              </span>

              <div className="modal-nav-group">
                <button
                  type="button"
                  className="contact-action-btn"
                  onClick={() =>
                    setActiveCertIdx(
                      (activeCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length,
                    )
                  }
                >
                  <ChevronLeft size={14} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  className="contact-action-btn"
                  onClick={() => setActiveCertIdx((activeCertIdx + 1) % CERTIFICATES.length)}
                >
                  <span>Next</span>
                  <ChevronRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
