import { useState, useEffect, useRef, useCallback } from 'react'

const COMMANDS = [
  { id: 'about',      label: 'Go to About',       section: '#about',      icon: '👤' },
  { id: 'experience', label: 'Go to Experience',  section: '#experience', icon: '💼' },
  { id: 'projects',   label: 'Go to Projects',    section: '#projects',   icon: '🚀' },
  { id: 'skills',     label: 'Go to Skills',      section: '#skills',     icon: '⚡' },
  { id: 'education',  label: 'Go to Education',   section: '#education',  icon: '🎓' },
  { id: 'contact',    label: 'Contact Me',         section: '#contact',    icon: '✉️' },
]

function navigateTo(section) {
  const el = document.querySelector(section)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function CommandPalette() {
  const [open,   setOpen]   = useState(false)
  const [query,  setQuery]  = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef   = useRef(null)
  const prevFocusRef = useRef(null)

  const filtered = COMMANDS.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase())
  )

  const execute = useCallback((cmd) => {
    navigateTo(cmd.section)
    setOpen(false)
  }, [])

  // Global keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(o => !o)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Custom event from Navbar ⌘K button
  useEffect(() => {
    const handler = () => setOpen(o => !o)
    window.addEventListener('open-command-palette', handler)
    return () => window.removeEventListener('open-command-palette', handler)
  }, [])

  // Focus management
  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement
      setQuery('')
      setCursor(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    } else {
      prevFocusRef.current?.focus()
    }
  }, [open])

  // Keyboard navigation inside palette
  const onKeyDown = useCallback((e) => {
    if (e.key === 'Escape') { setOpen(false); return }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor(c => Math.min(c + 1, filtered.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor(c => Math.max(c - 1, 0))
    }
    if (e.key === 'Enter' && filtered[cursor]) {
      execute(filtered[cursor])
    }
  }, [cursor, filtered, execute])

  // Reset cursor when query changes
  useEffect(() => { setCursor(0) }, [query])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
      style={{ backgroundColor: 'rgba(10,14,23,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg rounded-xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          boxShadow: '0 0 0 1px var(--border), 0 24px 80px rgba(0,0,0,0.6)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-faint)', flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command..."
            className="flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-[var(--text-faint)]"
            style={{ color: 'var(--text-primary)' }}
          />
          <kbd
            className="font-mono text-xs px-1.5 py-0.5 rounded border hidden sm:block"
            style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--text-faint)' }}
          >
            esc
          </kbd>
        </div>

        {/* Results */}
        <ul className="py-2 max-h-72 overflow-y-auto" role="listbox">
          {filtered.length === 0 && (
            <li className="px-4 py-8 text-center font-mono text-sm" style={{ color: 'var(--text-faint)' }}>
              No commands match &quot;{query}&quot;
            </li>
          )}
          {filtered.map((cmd, i) => (
            <li
              key={cmd.id}
              role="option"
              aria-selected={i === cursor}
              className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors duration-100"
              style={{
                backgroundColor: i === cursor ? 'rgba(255,122,69,0.08)' : 'transparent',
                borderLeft: i === cursor ? '2px solid var(--accent-primary)' : '2px solid transparent',
              }}
              onMouseEnter={() => setCursor(i)}
              onClick={() => execute(cmd)}
            >
              <span className="text-base" aria-hidden="true">{cmd.icon}</span>
              <span
                className="font-mono text-sm flex-1"
                style={{ color: i === cursor ? 'var(--accent-primary)' : 'var(--text-body)' }}
              >
                {cmd.label}
              </span>
              {i === cursor && (
                <kbd
                  className="font-mono text-xs px-1.5 py-0.5 rounded border"
                  style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--accent-secondary)' }}
                >
                  ↵
                </kbd>
              )}
            </li>
          ))}
        </ul>

        {/* Footer hint */}
        <div
          className="flex items-center gap-4 px-4 py-2.5 font-mono text-xs"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--text-faint)' }}
        >
          <span><kbd style={{ color: 'var(--accent-secondary)' }}>↑↓</kbd> navigate</span>
          <span><kbd style={{ color: 'var(--accent-secondary)' }}>↵</kbd> select</span>
          <span><kbd style={{ color: 'var(--accent-secondary)' }}>esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
