import { Terminal } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio'

interface LogEntry {
  id: number
  command: string
  output: string[]
}

const QUICK_COMMANDS = ['projects', 'skills', 'contact', 'help', 'clear'] as const
const ALL_COMMANDS = ['projects', 'skills', 'contact', 'experience', 'about', 'help', 'clear'] as const

function evaluateCommand(raw: string): string[] {
  const cleaned = raw.trim().toLowerCase().replace(/^run\s+/, '')

  if (cleaned === 'help') {
    return [
      'Available commands:',
      '  projects    — list Jarvis 3.0, ADTCN, AegisAI, Math AI Engine + GitHub repos',
      '  skills      — list technical skills grouped by domain',
      '  contact     — print email, GitHub, and LinkedIn',
      '  experience  — print internship and education summary',
      '  clear       — clear console output',
    ]
  }

  if (cleaned === 'projects') {
    return PROJECTS.map(
      (p, i) =>
        `${i + 1}. ${p.title} [${p.tech.slice(0, 4).join(', ')}]\n   ${p.built[0]}\n   Repo: ${
          p.links.repo.url ?? 'TODO'
        }`,
    )
  }

  if (cleaned === 'skills') {
    return SKILL_GROUPS.map((g) => `${g.area}: ${g.items.join(', ')}`)
  }

  if (cleaned === 'contact') {
    return [
      `Name:     ${PROFILE.name}`,
      `Location: ${PROFILE.location}`,
      `Email:    ${PROFILE.contact.email}`,
      `GitHub:   ${PROFILE.contact.githubUrl}`,
      `LinkedIn: ${PROFILE.contact.linkedinUrl}`,
    ]
  }

  if (cleaned === 'experience' || cleaned === 'about') {
    const exp = EXPERIENCE[0]
    return [
      `${PROFILE.name} — ${PROFILE.education.degree} (${PROFILE.education.graduation})`,
      `${PROFILE.education.minor}`,
      `University: ${PROFILE.education.institution}`,
      `Experience: ${exp.role}, ${exp.organization} (${exp.period})`,
      `            ${exp.details[0]}`,
    ]
  }

  return [
    `Unknown command: "${raw.trim()}". Try "projects", "skills", "contact", or "help".`,
  ]
}

export function MissionTerminal() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState<number>(-1)
  const [entries, setEntries] = useState<LogEntry[]>([
    {
      id: 0,
      command: 'help',
      output: evaluateCommand('help'),
    },
  ])

  const outputRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const nextId = useRef(1)

  useEffect(() => {
    const el = outputRef.current
    if (!el) return
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => window.cancelAnimationFrame(raf)
  }, [entries])

  const execute = (rawCmd: string) => {
    const trimmed = rawCmd.trim()
    if (!trimmed) {
      setEntries((prev) => [
        ...prev,
        {
          id: nextId.current++,
          command: '(empty)',
          output: ['Type a command ("projects", "skills", "contact", "help") or click a chip above.'],
        },
      ])
      inputRef.current?.focus()
      return
    }

    if (trimmed.toLowerCase() === 'clear') {
      setEntries([])
      setInput('')
      setHistory((prev) => [trimmed, ...prev])
      setHistoryIdx(-1)
      return
    }

    const result = evaluateCommand(trimmed)
    setEntries((prev) => [
      ...prev,
      {
        id: nextId.current++,
        command: trimmed,
        output: result,
      },
    ])
    setHistory((prev) => [trimmed, ...prev])
    setHistoryIdx(-1)
    setInput('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    execute(input)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab') {
      const partial = input.trim().toLowerCase()
      if (!partial) return
      const match = ALL_COMMANDS.find((c) => c.startsWith(partial))
      if (match) {
        event.preventDefault()
        setInput(match)
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      const next = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(next)
      setInput(history[next])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        const next = historyIdx - 1
        setHistoryIdx(next)
        setInput(history[next])
      }
    }
  }

  return (
    <section id="terminal" className="section" aria-labelledby="terminal-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Interactive Console</div>
            <h2 id="terminal-heading" className="section-title">
              Command Terminal
            </h2>
          </div>
          <p className="section-subtitle">
            Type <code>projects</code>, <code>skills</code>, or <code>contact</code> — or use normal page navigation above anytime.
          </p>
        </div>

        <div className="terminal-shell">
          <div className="terminal-topbar">
            <div className="terminal-title-group">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <Terminal size={14} aria-hidden="true" />
              <span>shivam@portfolio:~</span>
            </div>

            <div className="terminal-quick-cmds" role="group" aria-label="Quick terminal commands">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="cmd-chip"
                  onClick={() => execute(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            className="terminal-body"
            onClick={(e) => {
              const target = e.target as HTMLElement
              if (target.closest('button, input, a')) return
              inputRef.current?.focus()
            }}
          >
            <div
              ref={outputRef}
              className="terminal-output"
              aria-live="polite"
              aria-label="Terminal output"
            >
              {entries.length === 0 ? (
                <div className="term-entry-lines">Console cleared. Type &quot;help&quot; to list commands.</div>
              ) : (
                entries.map((entry) => (
                  <div key={entry.id}>
                    <div className="term-entry-cmd">$ {entry.command}</div>
                    <pre className="term-entry-lines">{entry.output.join('\n')}</pre>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSubmit} className="terminal-prompt-form">
              <label htmlFor="mission-terminal-input" className="terminal-prompt-label">
                $
              </label>
              <input
                ref={inputRef}
                id="mission-terminal-input"
                type="text"
                className="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Type "projects", "skills", or "contact"...'
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="terminal-run-btn">
                Run
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
