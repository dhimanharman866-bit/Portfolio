import { useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SKILL_GROUPS = [
  {
    category: 'Generative & Agentic AI',
    color: 'primary',
    skills: ['LangChain', 'LangGraph', 'RAG Pipelines', 'FAISS', 'Prompt Engineering', 'Groq', 'OpenAI API'],
  },
  {
    category: 'Machine Learning',
    color: 'secondary',
    skills: ['Scikit-learn', 'AutoML', 'Feature Engineering', 'Model Evaluation', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    category: 'Backend & Web',
    color: 'muted',
    skills: ['FastAPI', 'React', 'Streamlit', 'SQLAlchemy', 'JWT Auth', 'REST APIs', 'PostgreSQL'],
  },
  {
    category: 'CS Fundamentals',
    color: 'muted',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'System Design Basics', 'OS Concepts', 'DBMS'],
  },
  {
    category: 'Tools & Ecosystem',
    color: 'muted',
    skills: ['Python', 'Git', 'Docker (basics)', 'VS Code', 'Jupyter', 'Vercel', 'GitHub Actions'],
  },
]

// Base tag styles per color
const colorBase = {
  primary:   { borderColor: 'rgba(255,122,69,0.35)',  color: 'var(--accent-primary)',   backgroundColor: 'rgba(255,122,69,0.05)'  },
  secondary: { borderColor: 'rgba(139,127,255,0.35)', color: 'var(--accent-secondary)', backgroundColor: 'rgba(139,127,255,0.05)' },
  muted:     { borderColor: 'var(--border)',           color: 'var(--text-muted)',        backgroundColor: 'var(--bg-surface-2)'    },
}
const colorHover = {
  primary:   { borderColor: 'rgba(255,122,69,0.7)',   color: 'var(--accent-primary)',   boxShadow: '0 0 14px rgba(255,122,69,0.25)'   },
  secondary: { borderColor: 'rgba(139,127,255,0.7)',  color: 'var(--accent-secondary)', boxShadow: '0 0 14px rgba(139,127,255,0.30)'  },
  muted:     { borderColor: 'rgba(255,122,69,0.5)',   color: 'var(--accent-primary)',   boxShadow: '0 0 14px rgba(139,127,255,0.20)'  },
}

// MagneticTag: uses ref-based transform, no setState in mousemove
function MagneticTag({ skill, color }) {
  const tagRef = useRef(null)
  const baseStyle = colorBase[color]
  const hoverStyle = colorHover[color]

  const onMouseMove = useCallback((e) => {
    const el = tagRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const dx = (e.clientX - cx) * 0.25  // ±6px max
    const dy = (e.clientY - cy) * 0.25
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`
    Object.assign(el.style, {
      borderColor: hoverStyle.borderColor,
      color:       hoverStyle.color,
      boxShadow:   hoverStyle.boxShadow,
    })
  }, [hoverStyle])

  const onMouseLeave = useCallback(() => {
    const el = tagRef.current
    if (!el) return
    el.style.transform = ''
    el.style.borderColor = baseStyle.borderColor
    el.style.color       = baseStyle.color
    el.style.boxShadow   = ''
  }, [baseStyle])

  return (
    <span
      ref={tagRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-flex items-center px-3 py-1.5 rounded-md border font-mono text-xs font-medium cursor-default"
      style={{
        transition: 'transform 0.25s cubic-bezier(0.23,1,0.32,1), border-color 0.2s, color 0.2s, box-shadow 0.2s',
        ...baseStyle,
      }}
    >
      {skill}
    </span>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="skills" className="section">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">// skills</p>
          <h2 className="section-title">What I work with</h2>

          <div className="space-y-8">
            {SKILL_GROUPS.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, x: -10 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: gi * 0.08 }}
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-faint)' }}>
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <MagneticTag key={skill} skill={skill} color={group.color} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
