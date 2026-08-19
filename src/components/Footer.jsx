export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-8" style={{ borderTop: '1px solid var(--border-muted)' }}>
      <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
          © {year} Harmanpreet Dhiman
        </p>
      </div>
    </footer>
  )
}
