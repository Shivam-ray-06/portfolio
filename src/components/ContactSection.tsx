import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './Icons'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Comms Uplink</div>
            <h2 id="contact-heading" className="section-title">
              Contact
            </h2>
          </div>
          <p className="section-subtitle">
            {PROFILE.seeking} Based in {PROFILE.location}.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div>
              <div className="contact-label">
                <Mail size={14} aria-hidden="true" />
                <span>Email</span>
              </div>
              <p className="contact-value">{PROFILE.contact.email}</p>
            </div>
            <div className="contact-actions">
              <a href={`mailto:${PROFILE.contact.email}`} className="contact-action-btn">
                <Mail size={13} aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="contact-action-btn"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="contact-card">
            <div>
              <div className="contact-label">
                <GitHubIcon size={14} />
                <span>GitHub</span>
              </div>
              <p className="contact-value">{PROFILE.contact.githubHandle}</p>
            </div>
            <div className="contact-actions">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span>Open Profile</span>
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div>
              <div className="contact-label">
                <LinkedInIcon size={14} />
                <span>LinkedIn</span>
              </div>
              <p className="contact-value">{PROFILE.contact.linkedinHandle}</p>
            </div>
            <div className="contact-actions">
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-btn"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span>Open Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
