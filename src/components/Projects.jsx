import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const PROJECTS = [
  {
    id: 'career-coach',
    label: 'project_01',
    name: 'AI Career & Interview Coach',
    summary: 'Full-stack platform for resume analysis, mock interviews & progress tracking.',
    impact: 'Full-stack platform that analyses your resume, runs personalised mock interviews via LLM, and tracks your prep progress — all with secure JWT-authenticated user accounts.',
    tech: ['React', 'FastAPI', 'LangChain', 'Groq LLM', 'SQLAlchemy', 'JWT'],
    github: 'https://github.com/dhimanharman866-bit',
    demo: null,
  },
  {
    id: 'rag-analyzer',
    label: 'project_02',
    name: 'RAG-Based Code Analyzer',
    summary: 'Upload a codebase and ask questions about it — grounded answers via FAISS + Groq.',
    impact: 'Upload a codebase and ask questions about it. Chunks code into a FAISS index, retrieves relevant context, and generates grounded explanations via Groq LLM — zero hallucinated imports.',
    tech: ['Python', 'LangChain', 'FAISS', 'Groq', 'Streamlit'],
    github: 'https://github.com/dhimanharman866-bit',
    demo: 'https://codemind6969.streamlit.app',
  },
  {
    id: 'automl',
    label: 'project_03',
    name: 'End-to-End AutoML Pipeline',
    summary: 'Upload CSV, pick a target column, get a trained model + FastAPI inference endpoint.',
    impact: 'Upload a CSV, pick a target column, and get a trained model with evaluation metrics and a FastAPI inference endpoint — no ML expertise required from the end user.',
    tech: ['Python', 'FastAPI', 'Scikit-learn', 'Streamlit', 'Pandas'],
    github: 'https://github.com/dhimanharman866-bit',
    demo: null,
  },
]

function ChevronIcon({ open }) {
  return (
    <motion.svg
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25 }}
      width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <polyline points="6 9 12 15 18 9" />
    </motion.svg>
  )
}

function ProjectCard({ project, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="rounded-lg border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: isOpen ? 'var(--accent-primary-dim)' : 'var(--border)',
        boxShadow: isOpen ? '0 0 0 1px var(--accent-primary-dim), 0 4px 24px var(--accent-primary-glow)' : 'none',
        transition: 'border-color 0.25s, box-shadow 0.25s',
      }}
    >
      {/* Header — always visible, clickable to toggle */}
      <button
        className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`project-body-${project.id}`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{project.label}</span>
          </div>
          <h3
            className="font-display text-base font-semibold leading-snug mb-2"
            style={{ color: isOpen ? 'var(--accent-primary)' : 'var(--text-primary)', transition: 'color 0.2s' }}
          >
            {project.name}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {project.summary}
          </p>
          {/* Tech tags — always visible */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tech.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
        <span style={{ color: isOpen ? 'var(--accent-primary)' : 'var(--text-faint)', transition: 'color 0.2s' }}>
          <ChevronIcon open={isOpen} />
        </span>
      </button>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`project-body-${project.id}`}
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div
              className="px-5 pb-5 pt-1"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--text-body)' }}>
                {project.impact}
              </p>
              <div className="flex items-center gap-5 mt-4 pt-4" style={{ borderTop: '1px solid var(--border-muted)' }}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent-primary)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)' }}
                >
                  <GitHubIcon size={14} />
                  source
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
                    style={{ color: 'var(--accent-secondary)' }}
                    onMouseEnter={e => { e.currentTarget.style.opacity = '0.75' }}
                    onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
                  >
                    <ExternalIcon size={13} />
                    live demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useScrollReveal()
  const [expandedId, setExpandedId] = useState(null)

  const toggle = (id) => setExpandedId(prev => prev === id ? null : id)

  return (
    <section id="projects" className="section">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <p className="section-label">// projects</p>
          <h2 className="section-title">Things I've built</h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {PROJECTS.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              isOpen={expandedId === project.id}
              onToggle={() => toggle(project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}

function ExternalIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}
