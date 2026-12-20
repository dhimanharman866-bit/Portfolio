import { useRef, useState, useLayoutEffect } from 'react'
import DevQuest from './DevQuest'

const commands = ['about','skills','projects','experience','education','contact','resume','play','clear','help']

function Result({command, run, skills}) {
  switch (command) {
    case 'help':
      return <>Type a command or tap one below.
        <div className="commands">{commands.map(name =>
          <button key={name} onClick={() => run(name)}>{name}</button>
        )}</div>
      </>
    case 'about':
      return <>I’m Harmanpreet, a final-year CSE student in Hoshiarpur building APIs and AI systems. <a href="#about">About me ↗</a></>
    case 'skills':
      return <>{Object.entries(skills).map(([group,list]) =>
        <div key={group}><strong>{group}</strong> · {list}</div>
      )}<a href="#skills">Toolkit ↗</a></>
    case 'projects':
      return <div className="commands"><a href="#projects">CareerPilot AI</a><a href="#codemind">CodeMind</a><a href="#automl">AutoML Pipeline</a></div>
    case 'experience':
      return <>AI/ML Intern · DIC MDART · Summer 2026<br/><a href="#experience">Experience and hackathons ↗</a></>
    case 'education':
      return <>B.E. Computer Science & Engineering · Panjab University · 2023–27<br/><a href="#education">Education and certifications ↗</a></>
    case 'contact':
      return <a href="mailto:dhimanharman866@gmail.com">dhimanharman866@gmail.com ↗</a>
    case 'resume':
      return <a href="/Harmanpreet_Dhiman_Resume.pdf" download>Download Resume (PDF) ↓</a>
    case 'play':
      return 'Dev Quest opened. Switch back anytime.'
    default:
      return <>Unknown command. Try <button onClick={() => run('help')}>help</button>.</>
  }
}

export default function HeroConsole({skills}) {
  const [game,setGame] = useState(false)
  const [lines,setLines] = useState(['help'])
  const [value,setValue] = useState('')
  const history = useRef([])
  const position = useRef(0)
  const input = useRef(null)
  const screen = useRef(null)

  useLayoutEffect(() => {
    if (!game) screen.current.scrollTop = screen.current.scrollHeight
  }, [lines, game])

  function run(raw) {
    const command = raw.trim().toLowerCase()
    if (!command) return
    history.current = [...history.current.slice(-49),command]
    position.current = history.current.length
    setValue('')
    setLines(prev => command === 'clear' ? [] : [...prev.slice(-49),command])
    if (command === 'play') setGame(true)
  }

  function onKey(event) {
    if (!['ArrowUp','ArrowDown'].includes(event.key)) return
    event.preventDefault()
    const next = position.current + (event.key === 'ArrowUp' ? -1 : 1)
    position.current = Math.max(0,Math.min(history.current.length,next))
    setValue(history.current[position.current] ?? '')
  }

  return <div className="hero-console">
    <div className="mode-switch">
      <button aria-pressed={!game} onClick={() => setGame(false)}>›_ Terminal</button>
      <button aria-pressed={game} onClick={() => setGame(true)}>▶ Dev Quest</button>
    </div>
    <aside hidden={game} className="terminal" aria-label="Portfolio terminal">
      <div className="shell-bar"><span aria-hidden="true"/>harman@portfolio ~</div>
      <div className="shell-screen" ref={screen} role="log" aria-label="Command output">
        {lines.map((command,i) => <div key={i} className="entry">
          <div><b>hd ~ $</b> {command}</div>
          <Result command={command} run={run} skills={skills}/>
        </div>)}
      </div>
      <form onSubmit={event => {event.preventDefault(); run(value); input.current.focus()}}>
        <b>hd ~ $</b>
        <input ref={input} aria-label="Portfolio command" placeholder="Type help" value={value}
          autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={80}
          onKeyDown={onKey} onChange={event => setValue(event.target.value)}/>
        <button aria-label="Run command">↵</button>
      </form>
    </aside>
    <div hidden={!game}><DevQuest/></div>
  </div>
}
