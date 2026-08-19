# Harmanpreet Dhiman — Portfolio

Personal portfolio website for Harmanpreet Dhiman, a final-year CSE student specialising in agentic AI systems, RAG pipelines, and full-stack AI applications.

**Live at:** [your-vercel-url.vercel.app](https://your-vercel-url.vercel.app)

---

## What's in this project

| Path | What it does |
|---|---|
| `src/main.jsx` | React entry point — mounts `<App />` into `#root` |
| `src/App.jsx` | Root layout — assembles all sections, gradient dividers |
| `src/index.css` | Global stylesheet, design tokens as CSS variables, utility classes |
| `src/components/Navbar.jsx` | Sticky top nav with scroll-spy and mobile hamburger |
| `src/components/Hero.jsx` | Terminal boot animation + name/tagline reveal |
| `src/components/About.jsx` | Personal summary + JSON-style quick facts panel |
| `src/components/Experience.jsx` | Timeline card for DIC MDART internship |
| `src/components/Projects.jsx` | Responsive 3-column project card grid |
| `src/components/Skills.jsx` | Grouped tag pills by category |
| `src/components/Education.jsx` | Degree + Oracle certification cards |
| `src/components/Contact.jsx` | Email CTA + GitHub link |
| `src/components/Footer.jsx` | Minimal copyright footer |
| `src/hooks/useScrollReveal.js` | Intersection Observer hook for scroll-reveal |
| `tailwind.config.js` | Tailwind config with custom design tokens |
| `vercel.json` | Vercel SPA rewrite rule |

---

## Tech stack — what, why, and how

### Vite + React

**What:** [Vite](https://vitejs.dev/) is the build tool; [React](https://react.dev/) handles the UI.

**Why:** Vite has near-instant HMR (Hot Module Replacement) during development and produces optimised static bundles for production with zero backend required. React's component model maps cleanly to sections of a single-page portfolio.

**How it works:**
- `index.html` is the single HTML shell. Vite injects the compiled JS bundle into it.
- `src/main.jsx` calls `ReactDOM.createRoot().render(<App />)` to boot the app.
- During `npm run dev`, Vite serves files from memory with HMR.
- `npm run build` outputs a static `dist/` folder ready for any CDN or static host.

---

### Tailwind CSS v3

**What:** A utility-first CSS framework.

**Why:** Enables writing styles directly in JSX without context-switching to separate CSS files. The purge/JIT engine only ships CSS that's actually used, keeping bundle sizes tiny.

**How it works:**
- `tailwind.config.js` extends the default theme with custom colours (`#0D1117`, `#E6A817`, etc.), fonts (JetBrains Mono, Inter), and animation keyframes.
- `postcss.config.js` tells PostCSS to run the Tailwind and Autoprefixer plugins at build time.
- `src/index.css` has `@tailwind base/components/utilities` directives that Tailwind expands.
- Design tokens are also defined as CSS custom properties (`--accent-amber: #E6A817`) so they can be referenced in non-Tailwind contexts (e.g., `backgroundImage` in inline styles).

---

### Framer Motion

**What:** A React animation library built on the Web Animations API.

**Why:** It handles the physics of entrance animations, hover micro-interactions, and staggered sequences declaratively — no manual `requestAnimationFrame` loops or CSS keyframe juggling. Crucially it exposes `useReducedMotion()` which reads the OS-level `prefers-reduced-motion` setting, letting us respect accessibility preferences with one hook call.

**How it works in each section:**

#### Hero — terminal boot sequence
The `TerminalLine` component runs a `setInterval` that increments a character counter on each tick, slicing the target string to produce a typewriter effect. Each line fires an `onDone` callback when it finishes, which advances a `bootStep` counter in the parent `Hero` component. Once all lines are done, `bootDone` flips to `true` and Framer Motion's `AnimatePresence` reveals the name/tagline block with `{ opacity: 0, y: 20 } → { opacity: 1, y: 0 }`.

If the user has `prefers-reduced-motion` enabled (checked via `useReducedMotion()`), or if they click/press Escape, the `instant` flag is set to `true` — all lines render immediately and the typewriter loop is skipped.

#### Scroll-reveal on sections
`useScrollReveal.js` wraps `IntersectionObserver`. Attach its `ref` to a DOM element; `isVisible` becomes `true` once 15% of the element is in the viewport. Pass `isVisible` as the `animate` prop condition on a `<motion.div>`:

```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isVisible ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.5 }}
>
```

The observer disconnects after the first trigger (fire-once), so the animation doesn't re-run on scroll-back.

#### Project cards — hover lift
`whileHover={{ y: -4 }}` on the card's `<motion.div>` gives a subtle upward float. The amber border glow on hover is handled by Tailwind's `group-hover:` and CSS `box-shadow`, which is lighter than animating transforms for border effects.

---

### useScrollReveal hook

**What:** A custom React hook using the native `IntersectionObserver` API.

**Why:** Framer Motion's `useInView` hook is an alternative, but the custom hook gives finer control (fire-once, configurable threshold) without an extra import in every component.

**How it works:**
```
1. useRef creates a stable ref for the DOM element
2. useEffect registers an IntersectionObserver targeting that ref
3. When the element's intersection ratio crosses `threshold`, isVisible → true
4. observer.disconnect() is called immediately so the callback only fires once
5. Cleanup on unmount unobserves the element to prevent memory leaks
```

---

### Navbar scroll-spy

The `Navbar` registers a second `IntersectionObserver` watching all section elements simultaneously. When a section's intersection ratio passes 0.3 (30% visible), that section's `id` is set as the `active` state, highlighting the corresponding nav link in amber.

A separate `scroll` event listener toggles a `scrolled` boolean at 40px to add the `backdrop-blur + border` glass effect to the navbar background.

---

## Design system

| Token | Value | Usage |
|---|---|---|
| `--bg-base` | `#0D1117` | Page background |
| `--bg-surface` | `#161B22` | Cards, terminal window |
| `--bg-surface-2` | `#1C2128` | Tag pills, code panels |
| `--border` | `#30363D` | Card borders, dividers |
| `--accent-amber` | `#E6A817` | Primary accent — nav active, headings, CTAs |
| `--accent-blue` | `#58A6FF` | Secondary accent — links, labels |
| `--text-primary` | `#E6EDF3` | Headings, important text |
| `--text-muted` | `#8B949E` | Body text, descriptions |
| `--text-faint` | `#484F58` | Placeholders, metadata |

**Font pairing:**
- `JetBrains Mono` — section labels, nav links, project names, code elements, the terminal
- `Inter` — body text, descriptions, paragraphs

The pairing rule: anything that encodes _identity_ (names, labels, keys) uses mono. Anything that encodes _meaning_ (descriptions, explanations) uses the readable sans.

---

## Local development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deploying to Vercel

### Option A — CLI
```bash
npm install -g vercel
vercel
# Follow prompts: root = portfolio/, framework = Vite
```

### Option B — GitHub integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Vercel auto-detects Vite. Set:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy — done.

`vercel.json` includes a SPA rewrite rule (`/(.*) → /`) so direct URL navigation doesn't 404.

---

## Customising content

All content is co-located with its component — no separate data files to hunt through:

| To change | Edit file |
|---|---|
| Boot animation lines | `Hero.jsx` → `BOOT_LINES` array |
| Projects | `Projects.jsx` → `PROJECTS` array |
| Skills | `Skills.jsx` → `SKILL_GROUPS` array |
| Experience bullets | `Experience.jsx` → `<ul>` items |
| Education details | `Education.jsx` → key-value pairs |
| Contact email/GitHub | `Contact.jsx` |
| Colours / fonts | `tailwind.config.js` + `src/index.css` CSS vars |
