import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Experience() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="experience" className="section">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="section-label">// experience</p>
          <h2 className="section-title">Where I've worked</h2>

          {/* Timeline card */}
          <div className="relative pl-6" style={{ borderLeft: '1px solid var(--border)' }}>
            <div
              className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)', boxShadow: '0 0 0 4px var(--bg-base)' }}
            />

            <div className="card ml-2">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Agentic AI — Disease Diagnosis System
                  </h3>
                  <p className="font-mono text-sm mt-0.5" style={{ color: 'var(--accent-secondary)' }}>
                    DIC MDART · Summer Internship
                  </p>
                </div>
                <span
                  className="font-mono text-xs px-2.5 py-1 rounded whitespace-nowrap border"
                  style={{ color: 'var(--text-muted)', backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}
                >
                  Summer 2026
                </span>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-body)' }}>
                Contributed to an agentic disease-diagnosis pipeline built on{' '}
                <span style={{ color: 'var(--accent-primary)' }}>LangGraph</span> and{' '}
                <span style={{ color: 'var(--accent-primary)' }}>LangChain</span>, orchestrating
                a graph of specialised nodes — retriever, evaluator, and response
                generator — across patient symptom data. The system operated
                alongside a deterministic safety layer to ensure clinically acceptable
                outputs before surfacing results.
              </p>

              {/* What I did */}
              <ul className="space-y-2 mb-5">
                {[
                  'Designed and implemented LangGraph state-machine nodes for retrieval and evaluation stages',
                  'Integrated FAISS-backed vector search for grounded clinical knowledge retrieval',
                  'Tuned prompt templates to reduce hallucination rate on out-of-distribution symptoms',
                  'Collaborated with the safety team to define hard-stop rules before LLM response generation',
                ].map(item => (
                  <li key={item} className="flex gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                    <span className="font-mono flex-shrink-0" style={{ color: 'var(--accent-primary)' }}>›</span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {['LangGraph', 'LangChain', 'FAISS', 'Python', 'FastAPI', 'Prompt Engineering'].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
