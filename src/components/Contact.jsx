import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="contact" className="section">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="section-label justify-center flex">// contact</p>
          <h2 className="section-title text-center">Let's talk</h2>

          <p className="leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
            I'm looking for internships and full-time roles in AI/ML engineering.
            If you're building something interesting in the agentic AI space, I'd genuinely
            like to hear about it.
          </p>

          {/* Primary CTA */}
          <a
            href="mailto:dhimanharman866@gmail.com"
            className="inline-flex items-center gap-2.5 font-mono text-sm font-bold px-6 py-3 rounded-md transition-colors duration-200 mb-6"
            style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-base)' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary-dim)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)' }}
          >
            <MailIcon />
            dhimanharman866@gmail.com
          </a>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-muted)' }} />
            <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>or find me at</span>
            <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-muted)' }} />
          </div>

          {/* GitHub link */}
          <a
            href="https://github.com/dhimanharman866-bit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded-md transition-all duration-200 border"
            style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--accent-primary)'
              e.currentTarget.style.borderColor = 'rgba(255,122,69,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--text-muted)'
              e.currentTarget.style.borderColor = 'var(--border)'
            }}
          >
            <GitHubIcon />
            github.com/dhimanharman866-bit
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}
