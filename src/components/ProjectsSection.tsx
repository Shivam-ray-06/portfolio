import { ChevronDown, ChevronUp, Cpu, ExternalLink, FolderGit2, Layers } from 'lucide-react'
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

interface ExpandableProjectCardProps {
  project: ProjectItem
  isOpen: boolean
  isLead?: boolean
  onToggle: (id: string) => void
}

function ExpandableProjectCard({
  project,
  isOpen,
  isLead = false,
  onToggle,
}: ExpandableProjectCardProps) {
  const cardClass = isLead
    ? 'project-lead-card'
    : `project-card ${isOpen ? 'project-card-expanded' : ''}`

  const bodyGridClass = isOpen
    ? isLead
      ? 'project-lead-grid'
      : 'project-expanded-grid'
    : ''

  return (
    <article className={cardClass} aria-labelledby={`proj-${project.id}`}>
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
          onClick={() => onToggle(project.id)}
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
          onClick={() => onToggle(project.id)}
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

      <div
        className={bodyGridClass}
        style={isLead || !isOpen ? { marginTop: '1.1rem' } : undefined}
      >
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
}

export function ProjectsSection() {
  const topProjects = PROJECTS.filter((p) => p.tier === 'top')
  const moreProjects = PROJECTS.filter((p) => p.tier === 'more')

  const [featuredProject, ...secondaryTopProjects] = topProjects
  const [showAll, setShowAll] = useState(false)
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
              Projects
            </h2>
          </div>
          <p className="section-subtitle">
            Showing top {topProjects.length} featured systems first — click any project to animate its architecture, or expand all {PROJECTS.length} projects below.
          </p>
        </div>

        {/* Featured First & Largest: Jarvis 3.0 */}
        {featuredProject && (
          <ExpandableProjectCard
            project={featuredProject}
            isOpen={Boolean(openProjectIds[featuredProject.id])}
            isLead
            onToggle={toggleProjectDiagram}
          />
        )}

        {/* Remaining Top Projects + Optional Full Archive */}
        <div className="projects-stack">
          {secondaryTopProjects.map((project) => (
            <ExpandableProjectCard
              key={project.id}
              project={project}
              isOpen={Boolean(openProjectIds[project.id])}
              onToggle={toggleProjectDiagram}
            />
          ))}

          {showAll &&
            moreProjects.map((project) => (
              <ExpandableProjectCard
                key={project.id}
                project={project}
                isOpen={Boolean(openProjectIds[project.id])}
                onToggle={toggleProjectDiagram}
              />
            ))}
        </div>

        {/* Show All Projects Toggle Bar */}
        <div className="show-all-bar">
          <div className="show-all-meta">
            <Layers size={16} aria-hidden="true" />
            <span>
              {showAll
                ? `Showing all ${PROJECTS.length} projects`
                : `Showing top ${topProjects.length} of ${PROJECTS.length} projects (${moreProjects.length} more GitHub builds available)`}
            </span>
          </div>

          <button
            type="button"
            className="btn btn-secondary show-all-btn"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>{showAll ? `Show Top ${topProjects.length} Projects` : `Show All Projects (${PROJECTS.length})`}</span>
            {showAll ? (
              <ChevronUp size={16} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
