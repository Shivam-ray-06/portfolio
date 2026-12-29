import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ProjectDiagramSpec } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface NodeLayout {
  x: number
  y: number
  path: string
}

const SIX_NODE_LAYOUTS: NodeLayout[] = [
  { x: 14, y: 26, path: 'M 185 144 C 162 144, 162 55, 138 55' },
  { x: 14, y: 141, path: 'M 185 170 L 138 170' },
  { x: 14, y: 256, path: 'M 185 196 C 162 196, 162 285, 138 285' },
  { x: 402, y: 26, path: 'M 355 144 C 378 144, 378 55, 402 55' },
  { x: 402, y: 141, path: 'M 355 170 L 402 170' },
  { x: 402, y: 256, path: 'M 355 196 C 378 196, 378 285, 402 285' },
]

const FOUR_NODE_LAYOUTS: NodeLayout[] = [
  { x: 14, y: 74, path: 'M 185 152 C 162 152, 162 103, 138 103' },
  { x: 14, y: 208, path: 'M 185 188 C 162 188, 162 237, 138 237' },
  { x: 402, y: 74, path: 'M 355 152 C 378 152, 378 103, 402 103' },
  { x: 402, y: 208, path: 'M 355 188 C 378 188, 378 237, 402 237' },
]

export function ProjectDiagram({ spec, projectName }: { spec: ProjectDiagramSpec; projectName: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [packetPos, setPacketPos] = useState<{ x: number; y: number } | null>(null)
  const activePathRef = useRef<SVGPathElement | null>(null)

  const layouts = spec.nodes.length <= 4 ? FOUR_NODE_LAYOUTS : SIX_NODE_LAYOUTS
  const motionEnabled = !prefersReducedMotion && !isPaused
  const activeNode = spec.nodes[activeIndex] ?? spec.nodes[0]

  useEffect(() => {
    if (!motionEnabled) return
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % spec.nodes.length)
    }, 2600)
    return () => window.clearInterval(interval)
  }, [motionEnabled, spec.nodes.length])

  useEffect(() => {
    if (!motionEnabled) return

    let rafId = 0
    const start = performance.now()
    const duration = 1250

    const tick = (now: number) => {
      const pathEl = activePathRef.current
      if (pathEl) {
        const total = pathEl.getTotalLength()
        const progress = ((now - start) % duration) / duration
        const pt = pathEl.getPointAtLength(total * progress)
        setPacketPos({ x: pt.x, y: pt.y })
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [motionEnabled, activeIndex])

  return (
    <div className="diagram-panel" aria-label={`${projectName} interactive architecture diagram`}>
      <div className="diagram-toolbar">
        <span className="diagram-heading">{spec.toolbarLabel}</span>
        {!prefersReducedMotion && (
          <button
            type="button"
            className="motion-toggle"
            aria-pressed={isPaused}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            {isPaused ? (
              <>
                <Play size={12} aria-hidden="true" />
                <span>Resume Flow</span>
              </>
            ) : (
              <>
                <Pause size={12} aria-hidden="true" />
                <span>Pause Flow</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="diagram-stage">
        <svg
          className="diagram-svg"
          viewBox="0 0 540 340"
          role="img"
          aria-label={`${projectName} architecture diagram. Currently inspecting ${activeNode.name}.`}
        >
          {/* Signal bus paths */}
          {spec.nodes.map((node, idx) => {
            const layout = layouts[idx]
            if (!layout) return null
            const isActive = idx === activeIndex
            return (
              <path
                key={node.id}
                ref={isActive ? activePathRef : undefined}
                d={layout.path}
                className={
                  isActive
                    ? `bus-line-active ${motionEnabled ? 'bus-line-animated' : ''}`
                    : 'bus-line'
                }
              />
            )
          })}

          {/* Traveling telemetry packet */}
          {motionEnabled && packetPos && (
            <circle cx={packetPos.x} cy={packetPos.y} r={4.6} fill="#34d399" stroke="#03150e" strokeWidth="1.5" />
          )}

          {/* Central Core Node */}
          <g>
            <rect
              x="185"
              y="112"
              width="170"
              height="116"
              rx="14"
              fill="#0c1816"
              stroke="#10b981"
              strokeOpacity="0.82"
              strokeWidth="1.6"
            />
            <text
              x="270"
              y="138"
              textAnchor="middle"
              fill="#34d399"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="1.1"
            >
              {spec.coreLabel}
            </text>
            <text
              x="270"
              y="161"
              textAnchor="middle"
              fill="#eef4f8"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="14.5"
              fontWeight="700"
            >
              {spec.coreTitle}
            </text>
            <text
              x="270"
              y="182"
              textAnchor="middle"
              fill="#a4b3c5"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.2"
            >
              {spec.coreSub}
            </text>
            <text
              x="270"
              y="202"
              textAnchor="middle"
              fill="#6f8096"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.6"
            >
              {spec.coreMeta}
            </text>
          </g>

          {/* Module / Agent Nodes */}
          {spec.nodes.map((node, idx) => {
            const layout = layouts[idx]
            if (!layout) return null
            const isActive = idx === activeIndex
            return (
              <g
                key={node.id}
                className="agent-node-btn"
                onClick={() => setActiveIndex(idx)}
              >
                <rect
                  x={layout.x}
                  y={layout.y}
                  width="124"
                  height="58"
                  rx="11"
                  fill={isActive ? '#102620' : '#0f1720'}
                  stroke={isActive ? '#34d399' : 'rgba(148, 163, 184, 0.24)'}
                  strokeWidth={isActive ? '1.8' : '1.1'}
                />
                <text
                  x={layout.x + 62}
                  y={layout.y + 24}
                  textAnchor="middle"
                  fill={isActive ? '#34d399' : '#eef4f8'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.4"
                  fontWeight="600"
                >
                  {node.name}
                </text>
                <text
                  x={layout.x + 62}
                  y={layout.y + 42}
                  textAnchor="middle"
                  fill="#9aa7b8"
                  fontFamily="Inter, sans-serif"
                  fontSize="9.2"
                >
                  {node.role}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Accessible Selector Chips */}
      <div className="agent-chip-row" role="group" aria-label={`Select ${projectName} component to inspect`}>
        {spec.nodes.map((node, idx) => (
          <button
            key={node.id}
            type="button"
            className="agent-chip"
            aria-pressed={idx === activeIndex}
            onClick={() => setActiveIndex(idx)}
          >
            {node.name}
          </button>
        ))}
      </div>

      {/* Active Node Inspector */}
      <div className="agent-inspector" aria-live="polite">
        <div className="agent-inspector-header">
          <span className="agent-inspector-name">{activeNode.name}</span>
          <span className="agent-inspector-role">{activeNode.role}</span>
        </div>
        <p className="agent-inspector-copy">{activeNode.detail}</p>
        <p className="agent-inspector-boundary">{activeNode.boundary}</p>
      </div>
    </div>
  )
}
