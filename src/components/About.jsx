import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="section">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="section-label">// about</p>
          <h2 className="section-title">Who I am</h2>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Text */}
            <div className="space-y-4">
              <p className="leading-relaxed" style={{ color: 'var(--text-body)' }}>
                I'm a final-year Computer Science &amp; Engineering student at{' '}
                <span className="font-medium" style={{ color: 'var(--text-primary)' }}>UIET, Panjab University</span>{' '}
                (batch 2023–27), currently focused on building systems that go beyond single
                LLM calls — multi-agent workflows, retrieval-augmented pipelines, and
                full-stack AI applications that actually work in production.
              </p>
              <p className="leading-relaxed" style={{ color: 'var(--text-body)' }}>
                My stack centers around{' '}
                <span style={{ color: 'var(--accent-primary)' }}>LangChain</span>,{' '}
                <span style={{ color: 'var(--accent-primary)' }}>LangGraph</span>, and{' '}
                <span style={{ color: 'var(--accent-primary)' }}>RAG pipelines</span> on the AI side, with{' '}
                <span style={{ color: 'var(--accent-primary)' }}>FastAPI</span> and{' '}
                <span style={{ color: 'var(--accent-primary)' }}>React</span> handling the backend and frontend.
                I completed an agentic AI internship applying these to real-world healthcare
                diagnostics — where reliability and determinism matter more than benchmarks.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                I care about systems that are composable, debuggable, and incrementally
                improvable — not just impressive demos.
              </p>
            </div>

            {/* Quick facts panel */}
            <div className="rounded-lg p-5 font-mono text-sm space-y-3 border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
              <div className="text-xs mb-4" style={{ color: 'var(--text-faint)' }}>// quick_facts.json</div>
              {[
                ['university', 'UIET, Panjab University'],
                ['degree', 'B.E. Computer Science &amp; Engg'],
                ['batch', '2023 → 2027'],
                ['focus', 'Agentic AI · RAG · Full-stack'],
                ['location', 'India'],
                ['status', '"actively looking"'],
              ].map(([key, val]) => (
                <div key={key} className="flex gap-2">
                  <span className="flex-shrink-0" style={{ color: 'var(--accent-secondary)' }}>&quot;{key}&quot;:</span>
                  <span style={{ color: 'var(--accent-primary)' }}>&quot;{val}&quot;</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
