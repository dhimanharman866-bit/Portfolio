import { useEffect, useRef, useState, useCallback } from 'react'
import { useReducedMotion } from 'framer-motion'

// ─── Graph data ───────────────────────────────────────────────────────────────
const NODES_FULL = [
  { id: 'root',       label: 'Harmanpreet Dhiman', desc: 'Builder of agentic AI systems',      isRoot: true },
  { id: 'langgraph',  label: 'LangGraph',           desc: 'Stateful multi-agent orchestration'              },
  { id: 'langchain',  label: 'LangChain',           desc: 'LLM application framework'                       },
  { id: 'rag',        label: 'RAG Pipelines',       desc: 'Retrieval-augmented generation'                  },
  { id: 'fastapi',    label: 'FastAPI',             desc: 'High-performance Python APIs'                    },
  { id: 'react',      label: 'React',               desc: 'Component-driven UI development'                 },
  { id: 'pytorch',    label: 'PyTorch',             desc: 'Deep learning & model training'                  },
  { id: 'faiss',      label: 'FAISS',               desc: 'Vector similarity search at scale'               },
  { id: 'groq',       label: 'Groq',                desc: 'Ultra-fast LLM inference'                        },
]
const NODES_MOBILE = ['root', 'langgraph', 'langchain', 'rag', 'fastapi']

const EDGES = [
  ['root', 'langgraph'], ['root', 'langchain'], ['root', 'rag'],
  ['root', 'fastapi'],   ['root', 'react'],     ['root', 'groq'],
  ['root', 'pytorch'],   ['root', 'faiss'],
  ['langgraph', 'langchain'], ['langchain', 'rag'],
  ['rag', 'faiss'], ['fastapi', 'react'], ['langchain', 'groq'],
]

// ─── Radius constants ─────────────────────────────────────────────────────────
const ROOT_R_DESKTOP = 11
const ROOT_R_MOBILE  = 9
const SKILL_R_DESKTOP = 7
const SKILL_R_MOBILE  = 6

// ─── Layout: hub-and-spoke ellipse ────────────────────────────────────────────
// Each node gets x, y (current), ox, oy (drift origin), phase (rAF offset), r (radius)
function buildLayout(nodes, cx, cy, rx, ry, isMob) {
  const rootR  = isMob ? ROOT_R_MOBILE  : ROOT_R_DESKTOP
  const skillR = isMob ? SKILL_R_MOBILE : SKILL_R_DESKTOP
  const spokes = nodes.filter(n => !n.isRoot)
  return nodes.map(n => {
    if (n.isRoot) {
      return { ...n, x: cx, y: cy, ox: cx, oy: cy, phase: 0, r: rootR }
    }
    const i     = spokes.indexOf(n)
    const angle = (i / spokes.length) * Math.PI * 2 - Math.PI / 2
    const x     = cx + Math.cos(angle) * rx
    const y     = cy + Math.sin(angle) * ry
    return { ...n, x, y, ox: x, oy: y, phase: (i / spokes.length) * Math.PI * 2, r: skillR }
  })
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const glowRef    = useRef(null)
  const svgRef     = useRef(null)
  const circleRefs = useRef({})
  const labelRefs  = useRef({})
  const lineRefs   = useRef({})
  const rafRef     = useRef(null)
  const dragRef    = useRef(null)

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640
  const canvasH  = isMobile ? 220 : 310

  const activeNodeIds = isMobile ? NODES_MOBILE : NODES_FULL.map(n => n.id)
  const activeNodes   = NODES_FULL.filter(n => activeNodeIds.includes(n.id))
  const activeEdges   = EDGES.filter(([a, b]) => activeNodeIds.includes(a) && activeNodeIds.includes(b))

  // ─── KEY FIX: pre-init positions synchronously so JSX renders all nodes ──────
  // useRef lazy initializer: runs once, before the first render's return
  const nodesRef = useRef(null)
  if (!nodesRef.current) {
    // Use a reasonable default canvas width (800px); corrected after mount
    const defW = 800
    const defH = canvasH
    const cx   = defW / 2
    const cy   = defH / 2
    const rx   = isMobile ? 140 : 270
    const ry   = isMobile ? 75  : 115
    nodesRef.current = buildLayout(activeNodes, cx, cy, rx, ry, isMobile)
  }

  const [hoveredId, setHoveredId] = useState(null)
  const [tooltip, setTooltip]     = useState({ x: 0, y: 0, text: '' })

  // ─── After mount: correct positions to actual SVG pixel size ─────────────────
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const { width, height } = svg.getBoundingClientRect()
    if (width < 10) return // guard against zero-size

    const cx = width  / 2
    const cy = height / 2
    const rx = isMobile ? Math.min(width * 0.40, 145) : Math.min(width * 0.40, 280)
    const ry = isMobile ? 75 : 115

    const layout = buildLayout(activeNodes, cx, cy, rx, ry, isMobile)
    nodesRef.current = layout

    // Immediately push corrected positions to already-rendered DOM elements
    layout.forEach(node => {
      const circ = circleRefs.current[node.id]
      const lbl  = labelRefs.current[node.id]
      if (circ) { circ.setAttribute('cx', node.x); circ.setAttribute('cy', node.y) }
      if (lbl)  { lbl.setAttribute('x', node.x);  lbl.setAttribute('y', node.y + node.r + 8) }
    })
    activeEdges.forEach(([aId, bId]) => {
      const a    = layout.find(n => n.id === aId)
      const b    = layout.find(n => n.id === bId)
      const line = lineRefs.current[`${aId}-${bId}`]
      if (a && b && line) {
        line.setAttribute('x1', a.x); line.setAttribute('y1', a.y)
        line.setAttribute('x2', b.x); line.setAttribute('y2', b.y)
      }
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Idle drift rAF loop — all DOM updates via setAttribute, zero setState ────
  useEffect(() => {
    if (shouldReduceMotion) return

    let t = 0
    function frame() {
      t += 0.008
      nodesRef.current.forEach(node => {
        if (node.isRoot || dragRef.current?.id === node.id) return
        const dx = Math.sin(t + node.phase)       * 5
        const dy = Math.cos(t + node.phase * 1.3) * 3
        node.x = node.ox + dx
        node.y = node.oy + dy

        const circ = circleRefs.current[node.id]
        const lbl  = labelRefs.current[node.id]
        if (circ) { circ.setAttribute('cx', node.x); circ.setAttribute('cy', node.y) }
        if (lbl)  { lbl.setAttribute('x', node.x);  lbl.setAttribute('y', node.y + node.r + 8) }
      })
      activeEdges.forEach(([aId, bId]) => {
        const a    = nodesRef.current.find(n => n.id === aId)
        const b    = nodesRef.current.find(n => n.id === bId)
        const line = lineRefs.current[`${aId}-${bId}`]
        if (a && b && line) {
          line.setAttribute('x1', a.x); line.setAttribute('y1', a.y)
          line.setAttribute('x2', b.x); line.setAttribute('y2', b.y)
        }
      })
      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [shouldReduceMotion]) // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Drag (pointer events — works for mouse + touch) ─────────────────────────
  const onPointerDown = useCallback((e, nodeId) => {
    if (nodeId === 'root') return
    e.currentTarget.setPointerCapture(e.pointerId)
    const node = nodesRef.current.find(n => n.id === nodeId)
    if (!node) return
    dragRef.current = { id: nodeId, startX: e.clientX, startY: e.clientY, origX: node.x, origY: node.y }
    e.preventDefault()
  }, [])

  const onPointerMove = useCallback((e) => {
    if (!dragRef.current) return
    const { id, startX, startY, origX, origY } = dragRef.current
    const node = nodesRef.current.find(n => n.id === id)
    if (!node) return
    node.x  = origX + (e.clientX - startX)
    node.y  = origY + (e.clientY - startY)
    node.ox = node.x; node.oy = node.y // anchor drift origin

    const circ = circleRefs.current[id]
    const lbl  = labelRefs.current[id]
    if (circ) { circ.setAttribute('cx', node.x); circ.setAttribute('cy', node.y) }
    if (lbl)  { lbl.setAttribute('x', node.x);  lbl.setAttribute('y', node.y + node.r + 8) }

    activeEdges.forEach(([aId, bId]) => {
      if (aId !== id && bId !== id) return
      const a    = nodesRef.current.find(n => n.id === aId)
      const b    = nodesRef.current.find(n => n.id === bId)
      const line = lineRefs.current[`${aId}-${bId}`]
      if (a && b && line) {
        line.setAttribute('x1', a.x); line.setAttribute('y1', a.y)
        line.setAttribute('x2', b.x); line.setAttribute('y2', b.y)
      }
    })
    e.preventDefault()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const onPointerUp = useCallback(() => { dragRef.current = null }, [])

  // ─── Cursor glow — position via CSS custom properties, no setState ────────────
  const isTouchOnly = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  const onMouseMove = useCallback((e) => {
    if (!glowRef.current || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    glowRef.current.style.setProperty('--gx', `${e.clientX - rect.left}px`)
    glowRef.current.style.setProperty('--gy', `${e.clientY - rect.top}px`)
    glowRef.current.style.opacity = '1'
  }, [])

  const onMouseLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = '0'
  }, [])

  // ─── Hover (single setState on enter/leave, NOT per-frame) ───────────────────
  const onNodeEnter = useCallback((e, node) => {
    setHoveredId(node.id)
    const rect = sectionRef.current?.getBoundingClientRect()
    if (rect) setTooltip({ x: e.clientX - rect.left, y: e.clientY - rect.top - 44, text: node.desc })
  }, [])
  const onNodeLeave = useCallback(() => setHoveredId(null), [])

  // ─── Render ───────────────────────────────────────────────────────────────────
  return (
    <section
      id="hero"
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-14"
      onMouseMove={isTouchOnly ? undefined : onMouseMove}
      onMouseLeave={isTouchOnly ? undefined : onMouseLeave}
    >
      {/* Ember cursor glow — hero only */}
      {!isTouchOnly && (
        <div
          ref={glowRef}
          className="pointer-events-none absolute"
          style={{
            width: 560, height: 560, borderRadius: '50%',
            opacity: 0, transition: 'opacity 0.35s',
            background: 'radial-gradient(circle, rgba(255,122,69,0.09) 0%, transparent 68%)',
            transform: 'translate(-50%,-50%)',
            left: 'var(--gx,50%)', top: 'var(--gy,50%)',
          }}
        />
      )}

      <div className="max-w-5xl mx-auto px-6 w-full">

        {/* ── SVG Node Graph ── */}
        <div className="relative w-full mb-8" style={{ height: canvasH }}>
          <svg
            ref={svgRef}
            width="100%" height="100%"
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            aria-label="Interactive skill graph"
          >
            <defs>
              <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur"/>
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

            {/* Edges — violet tint, visible at rest */}
            {activeEdges.map(([aId, bId]) => {
              const a = nodesRef.current.find(n => n.id === aId)
              const b = nodesRef.current.find(n => n.id === bId)
              const hi = hoveredId === aId || hoveredId === bId
              return (
                <line
                  key={`${aId}-${bId}`}
                  ref={el => { lineRefs.current[`${aId}-${bId}`] = el }}
                  x1={a?.x ?? 0} y1={a?.y ?? 0}
                  x2={b?.x ?? 0} y2={b?.y ?? 0}
                  stroke="#8B7FFF"
                  strokeWidth={hi ? 1.5 : 1}
                  strokeOpacity={hi ? 0.9 : 0.28}
                  style={{ transition: 'stroke-opacity 0.22s, stroke-width 0.22s' }}
                />
              )
            })}

            {/* Nodes */}
            {nodesRef.current.map(node => {
              const isHover     = hoveredId === node.id
              const isConnected = !!hoveredId && !node.isRoot &&
                activeEdges.some(([a, b]) =>
                  (a === hoveredId && b === node.id) || (b === hoveredId && a === node.id)
                )

              return (
                <g
                  key={node.id}
                  style={{ cursor: node.isRoot ? 'default' : 'grab' }}
                  onPointerDown={e => onPointerDown(e, node.id)}
                  onMouseEnter={e => onNodeEnter(e, node)}
                  onMouseLeave={onNodeLeave}
                  filter={isHover ? 'url(#node-glow)' : undefined}
                >
                  {/* Hover halo ring (skill nodes only) */}
                  {isHover && !node.isRoot && (
                    <circle
                      cx={node.x} cy={node.y} r={node.r + 6}
                      fill="none"
                      stroke="#8B7FFF" strokeWidth="1" strokeOpacity="0.55"
                    />
                  )}

                  {/* Root node: solid ember filled circle */}
                  {node.isRoot && (
                    <>
                      {/* Outer pulse ring */}
                      <circle
                        cx={node.x} cy={node.y} r={node.r + 5}
                        fill="none"
                        stroke="#FF7A45" strokeWidth="1" strokeOpacity="0.3"
                      />
                      <circle
                        ref={el => { circleRefs.current[node.id] = el }}
                        cx={node.x} cy={node.y} r={node.r}
                        fill="#FF7A45" fillOpacity="0.92"
                        stroke="#FF7A45" strokeWidth="0"
                      />
                      {/* Inner dot accent */}
                      <circle cx={node.x} cy={node.y} r={3} fill="rgba(10,14,23,0.45)" />
                    </>
                  )}

                  {/* Skill nodes: outlined circle with bg fill */}
                  {!node.isRoot && (
                    <circle
                      ref={el => { circleRefs.current[node.id] = el }}
                      cx={node.x} cy={node.y} r={node.r}
                      fill="#0A0E17"
                      stroke={isHover || isConnected ? '#8B7FFF' : 'rgba(139,127,255,0.55)'}
                      strokeWidth="1.5"
                      style={{ transition: 'stroke 0.2s, stroke-opacity 0.2s' }}
                    />
                  )}

                  {/* Label — positioned below node circle */}
                  <text
                    ref={el => { labelRefs.current[node.id] = el }}
                    x={node.x}
                    y={node.y + node.r + 8}
                    textAnchor="middle"
                    dominantBaseline="hanging"
                    fontSize={node.isRoot ? (isMobile ? 9.5 : 11) : (isMobile ? 8.5 : 10.5)}
                    fontFamily="'JetBrains Mono', monospace"
                    fontWeight={node.isRoot ? '600' : '400'}
                    fill={
                      node.isRoot
                        ? '#FF7A45'
                        : isHover || isConnected
                          ? '#F2EFE9'
                          : '#8B92A8'
                    }
                    style={{ transition: 'fill 0.2s', pointerEvents: 'none', userSelect: 'none' }}
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Hover tooltip */}
          {hoveredId && tooltip.text && (
            <div
              className="absolute pointer-events-none font-mono text-xs px-2.5 py-1.5 rounded border"
              style={{
                left: tooltip.x, top: tooltip.y,
                transform: 'translate(-50%,-100%)',
                backgroundColor: 'var(--bg-surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
                zIndex: 10,
                boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
              }}
            >
              {tooltip.text}
            </div>
          )}
        </div>

        {/* ── Name + role + CTAs ── */}
        <div>
          <h1
            className="font-display font-bold tracking-tight mb-3"
            style={{
              fontSize: 'clamp(2rem, 6vw, 3.75rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Harmanpreet{' '}
            <span style={{ color: 'var(--accent-primary)' }}>Dhiman</span>
          </h1>

          <p
            className="font-mono mb-8 leading-relaxed"
            style={{ fontSize: 'clamp(0.85rem, 2vw, 1.05rem)', color: 'var(--text-muted)' }}
          >
            <span style={{ color: 'var(--accent-secondary)' }}>student</span> @UIET_PU
            {' · '}building{' '}
            <span style={{ color: 'var(--accent-primary)' }}>agentic AI systems</span>
            {' · '}RAG pipelines{' · '}full-stack AI apps
          </p>

          {/* CTA links */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/dhimanharman866-bit"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm px-4 py-2 rounded-md transition-all duration-200 border"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent-primary)'; e.currentTarget.style.color='var(--accent-primary)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-primary)' }}
            >
              <GitHubIcon />github
            </a>
            <a
              href="mailto:dhimanharman866@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold px-4 py-2 rounded-md transition-colors duration-200"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-base)' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor='var(--accent-primary-dim)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor='var(--accent-primary)' }}
            >
              <MailIcon />get in touch
            </a>
          </div>

          {/* ⌘K hint */}
          <p className="font-mono text-xs mt-5" style={{ color: 'var(--text-faint)' }}>
            Press{' '}
            <kbd
              className="px-1.5 py-0.5 rounded border font-mono text-xs"
              style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--accent-secondary)' }}
            >⌘K</kbd>
            {' '}to navigate
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>scroll</span>
        <svg
          width="16" height="16" viewBox="0 0 16 16" fill="none"
          style={{ color: 'var(--text-faint)', animation: 'scrollBob 1.5s ease-in-out infinite' }}
        >
          <path d="M8 3v10M3 9l5 4 5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <style>{`
        @keyframes scrollBob {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(5px); }
        }
      `}</style>
    </section>
  )
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}
