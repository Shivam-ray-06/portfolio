import { ChevronDown, ChevronUp, Cpu, ExternalLink, FolderGit2 } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { ProjectDiagram } from './ProjectDiagram'

function ProjectLinks({ links }: { links: ProjectItem['links'] }) {
  return (
    <div className="project-links-row">
      {links.repo.url ? (
        <a
          href={links.repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link-btn"
        >
          <FolderGit2 size={14} aria-hidden="true" />
          <span>{links.repo.label}</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      ) : (
        <span className="todo-link-chip" title="Add repository URL in src/data/portfolio.ts">
          <FolderGit2 size={13} aria-hidden="true" />
          <span>{links.repo.label}</span>
        </span>
      )}

      {links.demo.url ? (
        <a
          href={links.demo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link-btn"
        >
          <ExternalLink size={13} aria-hidden="true" />
          <span>{links.demo.label}</span>
        </a>
      ) : (
        <span className="todo-link-chip" title="Add live demo URL in src/data/portfolio.ts">
          <ExternalLink size={13} aria-hidden="true" />
          <span>{links.demo.label}</span>
        </span>
      )}
    </div>
  )
}

export function ProjectsSection() {
  const [featuredProject, ...otherProjects] = PROJECTS
  const [openProjectIds, setOpenProjectIds] = useState<Record<string, boolean>>({
    'jarvis-3': true,
  })

  const toggleProjectDiagram = (projectId: string) => {
    setOpenProjectIds((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }))
  }

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Engineered Systems</div>
            <h2 id="projects-heading" className="section-title">
              Selected Projects
            </h2>
          </div>
          <p className="section-subtitle">
            Click any project to explore its interactive animated architecture diagram and inspect the GitHub repository.
          </p>
        </div>

        {/* Featured First & Largest: Jarvis 3.0 */}
        {featuredProject && (() => {
          const isFeaturedOpen = Boolean(openProjectIds[featuredProject.id])
          return (
            <article className="project-lead-card" aria-labelledby={`proj-${featuredProject.id}`}>
              <div className="project-meta-top">
                <span className="project-code">{featuredProject.code}</span>
                <span className="status-pill">{featuredProject.statusLabel}</span>
              </div>

              <div className="project-title-row">
                <button
                  type="button"
                  className="project-card-header-btn"
                  aria-expanded={isFeaturedOpen}
                  aria-controls={`diagram-${featuredProject.id}`}
                  onClick={() => toggleProjectDiagram(featuredProject.id)}
                >
                  <h3 id={`proj-${featuredProject.id}`} className="project-title">
                    {featuredProject.title}
                  </h3>
                  <p className="project-subtitle" style={{ marginBottom: 0 }}>
                    {featuredProject.subtitle}
                  </p>
                </button>

                <button
                  type="button"
                  className="diagram-toggle-btn"
                  aria-expanded={isFeaturedOpen}
                  aria-controls={`diagram-${featuredProject.id}`}
                  onClick={() => toggleProjectDiagram(featuredProject.id)}
                >
                  <Cpu size={14} aria-hidden="true" />
                  <span>{isFeaturedOpen ? 'Hide Animation' : 'Animate Architecture'}</span>
                  {isFeaturedOpen ? (
                    <ChevronUp size={14} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={14} aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className={isFeaturedOpen ? 'project-lead-grid' : ''} style={{ marginTop: '1.15rem' }}>
                <div>
                  <div className="project-block-label">Problem</div>
                  <p className="project-problem">{featuredProject.problem}</p>

                  <div className="project-block-label">What I Built</div>
                  <ul className="project-bullets">
                    {featuredProject.built.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-block-label">Tech Used</div>
                  <div className="tech-list">
                    {featuredProject.tech.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ProjectLinks links={featuredProject.links} />
                </div>

                {isFeaturedOpen && (
                  <div id={`diagram-${featuredProject.id}`}>
                    <ProjectDiagram spec={featuredProject.diagram} projectName={featuredProject.title} />
                  </div>
                )}
              </div>
            </article>
          )
        })()}

        {/* Interactive Click-to-Animate Cards: ADTCN, AegisAI, Math AI Engine */}
        <div className="projects-stack">
          {otherProjects.map((project) => {
            const isOpen = Boolean(openProjectIds[project.id])
            return (
              <article
                key={project.id}
                className={`project-card ${isOpen ? 'project-card-expanded' : ''}`}
                aria-labelledby={`proj-${project.id}`}
              >
                <div className="project-meta-top">
                  <span className="project-code">{project.code}</span>
                  <span className="status-pill">{project.statusLabel}</span>
                </div>

                <div className="project-title-row">
                  <button
                    type="button"
                    className="project-card-header-btn"
                    aria-expanded={isOpen}
                    aria-controls={`diagram-${project.id}`}
                    onClick={() => toggleProjectDiagram(project.id)}
                  >
                    <h3 id={`proj-${project.id}`} className="project-title">
                      {project.title}
                    </h3>
                    <p className="project-subtitle" style={{ marginBottom: 0 }}>
                      {project.subtitle}
                    </p>
                  </button>

                  <button
                    type="button"
                    className="diagram-toggle-btn"
                    aria-expanded={isOpen}
                    aria-controls={`diagram-${project.id}`}
                    onClick={() => toggleProjectDiagram(project.id)}
                  >
                    <Cpu size={14} aria-hidden="true" />
                    <span>{isOpen ? 'Hide Animation' : 'Animate Architecture'}</span>
                    {isOpen ? (
                      <ChevronUp size={14} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className={isOpen ? 'project-expanded-grid' : ''}>
                  <div>
                    <div className="project-block-label">Problem</div>
                    <p className="project-problem">{project.problem}</p>

                    <div className="project-block-label">What I Built</div>
                    <ul className="project-bullets">
                      {project.built.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="project-block-label">Tech Used</div>
                    <div className="tech-list">
                      {project.tech.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ProjectLinks links={project.links} />
                  </div>

                  {isOpen && (
                    <div id={`diagram-${project.id}`}>
                      <ProjectDiagram spec={project.diagram} projectName={project.title} />
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
