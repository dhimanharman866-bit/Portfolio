import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'about', href: '#about' },
  { label: 'experience', href: '#experience' },
  { label: 'projects', href: '#projects' },
  { label: 'skills', href: '#skills' },
  { label: 'education', href: '#education' },
  { label: 'contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy
  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.3, rootMargin: '-60px 0px 0px 0px' }
    )
    sections.forEach(s => s && observer.observe(s))
    return () => sections.forEach(s => s && observer.unobserve(s))
  }, [])

  const navBase = `fixed top-0 left-0 right-0 z-50 transition-all duration-300`
  const navBg = scrolled
    ? 'backdrop-blur-md border-b'
    : 'bg-transparent'

  return (
    <nav
      className={`${navBase} ${navBg}`}
      style={scrolled ? { backgroundColor: 'rgba(10,14,23,0.92)', borderColor: 'var(--border)' } : {}}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo + Status pill */}
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="font-mono text-sm font-bold tracking-wider hover:opacity-90 transition-opacity flex items-center gap-1.5"
            style={{ color: 'var(--text-primary)' }}
          >
            <span style={{ color: 'var(--accent-primary)' }}>&gt;</span>
            <span>harman<span style={{ color: 'var(--accent-primary)' }}>_</span></span>
          </a>

          <div
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[11px] border"
            style={{
              backgroundColor: 'rgba(16,185,129,0.08)',
              borderColor: 'rgba(16,185,129,0.25)',
              color: '#34d399',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>open to work</span>
          </div>
        </div>

        {/* Desktop links + Search trigger button */}
        <div className="hidden md:flex items-center gap-3">
          <ul className="flex items-center gap-1 bg-[var(--bg-surface-2)]/60 px-2 py-1 rounded-lg border border-[var(--border)]/60">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="font-mono text-xs px-3 py-1 rounded-md transition-all duration-200 block"
                  style={
                    active === href.slice(1)
                      ? { color: 'var(--accent-primary)', backgroundColor: 'rgba(255,122,69,0.12)' }
                      : { color: 'var(--text-muted)' }
                  }
                  onMouseEnter={e => { if (active !== href.slice(1)) e.currentTarget.style.color = 'var(--text-primary)' }}
                  onMouseLeave={e => { if (active !== href.slice(1)) e.currentTarget.style.color = 'var(--text-muted)' }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Search Trigger Button */}
          <button
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs transition-all group"
            style={{
              backgroundColor: 'var(--bg-surface-2)',
              borderColor: 'var(--border)',
              color: 'var(--text-muted)',
            }}
            onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
            aria-label="Open command palette"
            title="Press Ctrl+K or Cmd+K"
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--accent-primary)'
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-faint)' }}>
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <span className="hidden lg:inline text-xs" style={{ color: 'var(--text-faint)' }}>Quick jump</span>
            <kbd
              className="font-mono text-[10px] px-1.5 py-0.5 rounded border"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--accent-secondary)' }}
            >
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1.5 rounded-md border transition-colors"
          style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)' }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            {menuOpen
              ? <path fillRule="evenodd" clipRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
              : <path fillRule="evenodd" clipRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-b px-6 py-3" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block font-mono text-sm px-3 py-2 rounded-md transition-colors"
                  style={
                    active === href.slice(1)
                      ? { color: 'var(--accent-primary)', backgroundColor: 'rgba(255,122,69,0.1)' }
                      : { color: 'var(--text-muted)' }
                  }
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
