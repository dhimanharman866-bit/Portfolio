import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Education() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="education" className="section">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">// education &amp; certifications</p>
          <h2 className="section-title">Background</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Education */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 border"
                  style={{ backgroundColor: 'rgba(255,122,69,0.08)', borderColor: 'rgba(255,122,69,0.2)' }}
                >
                  <GraduationIcon />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    B.E. Computer Science &amp; Engineering
                  </h3>
                  <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--accent-secondary)' }}>
                    UIET, Panjab University
                  </p>
                </div>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Duration</span>
                  <span style={{ color: 'var(--text-body)' }}>2023 → 2027</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>CGPA</span>
                  <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>6.86 / 10</span>
                </div>
              </div>
            </motion.div>

            {/* Certification 1 - Oracle */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 border"
                  style={{ backgroundColor: 'rgba(255,122,69,0.08)', borderColor: 'rgba(255,122,69,0.2)' }}
                >
                  <BadgeIcon />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Oracle Certified Foundations Associate
                  </h3>
                  <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--accent-secondary)' }}>
                    Agentic AI
                  </p>
                </div>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Issuer</span>
                  <span style={{ color: 'var(--text-body)' }}>Oracle</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Issued</span>
                  <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>July 2026</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Domain</span>
                  <span style={{ color: 'var(--text-body)' }}>Agentic AI Systems</span>
                </div>
              </div>
            </motion.div>

            {/* Certification 2 - HackerRank SQL */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 border"
                  style={{ backgroundColor: 'rgba(255,122,69,0.08)', borderColor: 'rgba(255,122,69,0.2)' }}
                >
                  <BadgeIcon />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    SQL (Intermediate) Certificate
                  </h3>
                  <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--accent-secondary)' }}>
                    HackerRank
                  </p>
                </div>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Issuer</span>
                  <span style={{ color: 'var(--text-body)' }}>HackerRank</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Domain</span>
                  <span style={{ color: 'var(--text-body)' }}>Queries, Joins & Subqueries</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function GraduationIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  )
}

function BadgeIcon({ color = 'var(--accent-primary)' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  )
}
