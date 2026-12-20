import { useEffect, useRef, useState } from 'react'
import { drawQuest } from './questArt'
import { newGame, tick, platforms, items } from './quest'

const controls={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump'}
const pause={name:'Paused'}

export default function DevQuest(){
  const canvas=useRef(null)
  const game=useRef(null)
  const keys=useRef(new Set())
  const audio=useRef(null)
  const [sound,setSound]=useState(false)
  const [panel,setPanel]=useState(null)
  const [playing,setPlaying]=useState(false)
  const [achievements,setAchievements]=useState(0)

  function resume(reset=false){
    if(reset){
      game.current=newGame()
      setAchievements(0)
    }
    setPanel(null)
    setPlaying(true)
    canvas.current.focus({preventScroll:true})
  }

  useEffect(()=>()=>{audio.current?.close()},[])
  useEffect(()=>{
    const el=canvas.current
    const ctx=el.getContext('2d')
    const held=keys.current
    const g=game.current ??= newGame()
    let last=performance.now(),frame
    function stop(info){
      held.clear()
      setPlaying(false)
      setPanel({...info,score:g.score,skills:g.skills})
    }
    function suspend(){if(playing) stop(pause); held.clear()}
    function down(e){
      if(e.ctrlKey || e.metaKey || e.altKey) return
      if(e.code==='Escape'){suspend(); return}
      const key=controls[e.code]
      if(!key || panel) return
      e.preventDefault()
      if(e.repeat) return
      held.add(key)
      setPlaying(true)
    }
    function up(e){held.delete(controls[e.code])}
    function render(now){
      let remaining=Math.min(.05,(now-last)/1000)
      last=now
      let info
      while(playing && remaining>0 && !info){
        const dt=Math.min(remaining,1/120)
        info=tick(g,held,dt)
        remaining-=dt
      }
      if(g.sound && sound && audio.current){
        const ac=audio.current,osc=ac.createOscillator(),gain=ac.createGain()
        osc.frequency.value=g.sound
        gain.gain.value=.055
        gain.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.15)
        osc.connect(gain).connect(ac.destination)
        osc.start()
        osc.stop(ac.currentTime+.16)
      }
      g.sound=0
      if(g.skills!==achievements) setAchievements(g.skills)
      drawQuest(ctx,g,platforms,items)
      if(info) stop(info)
      else if(playing) frame=requestAnimationFrame(render)
    }
    render(last)
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting) suspend()})
    observer.observe(el)
    el.addEventListener('keydown',down)
    window.addEventListener('keyup',up)
    window.addEventListener('blur',suspend)
    return ()=>{
      cancelAnimationFrame(frame)
      observer.disconnect()
      el.removeEventListener('keydown',down)
      window.removeEventListener('keyup',up)
      window.removeEventListener('blur',suspend)
    }
  },[playing,panel,sound,achievements])

  return <aside className="quest" aria-label="Harman’s Dev Quest" onBlur={e=>{
    if(!e.currentTarget.contains(e.relatedTarget)){
      keys.current.clear()
      if(playing){setPlaying(false);setPanel(pause)}
    }
  }}>
    <div className="quest-title"><strong>Harman’s Dev Quest</strong>
      <button aria-pressed={sound} onClick={()=>{
        if(!sound){audio.current ??= new AudioContext();audio.current.resume()}
        setSound(!sound)
        if(!panel) canvas.current.focus({preventScroll:true})
      }}>Sound {sound?'on':'off'}</button>
    </div>
    <div className="stage">
      <canvas width="384" height="220" tabIndex={panel?-1:0} ref={canvas}
        aria-label="Platform game. Arrow keys or A and D to move, Space to jump. Escape to pause."
        onClick={()=>resume()}/>
      {panel && <div className="reward" role="status">
        <strong>{panel.name}</strong>
        {panel.detail && <span>{panel.detail}</span>}
        {(panel.flag || panel.over) && <span>{panel.score} points · {panel.skills}/5 skills</span>}
        <div>
          {panel.link && <a href={panel.link}>View project ↗</a>}
          {panel.flag && <><a href="/Harmanpreet_Dhiman_Resume.pdf" download>Resume ↓</a><a href="#contact">Contact</a></>}
          <button onClick={()=>resume(!!(panel.flag||panel.over))}>{panel.flag||panel.over?'Play again':'Continue →'}</button>
        </div>
      </div>}
    </div>
    <div className="pad">
      <button disabled={!!panel && panel.name!=='Paused'} onClick={()=>{
        keys.current.clear()
        if(playing){setPanel(pause);setPlaying(false)} else resume()
      }}>{playing?'Ⅱ Pause':panel?'Resume':'▶ Play'}</button>
      {['left','right','jump'].map((key,i)=>
        <button key={key} aria-label={key} disabled={!!panel}
          onPointerDown={e=>{
            e.preventDefault()
            e.currentTarget.setPointerCapture(e.pointerId)
            keys.current.add(key)
            resume()
          }}
          onLostPointerCapture={()=>{if(key!=='jump')keys.current.delete(key)}}
          onClick={e=>{
            if(e.detail===0){
              resume()
              keys.current.add(key)
              if(key!=='jump') setTimeout(()=>keys.current.delete(key),170)
            }
          }}>{['←','→','Jump ↑'][i]}</button>)}
    </div>
    <div className="instructions">Move with A/D or ← → · Space to jump<br/>Collect skills and land near chests to open them.</div>
    {achievements>=3 && <div className="badges">★ HackerRank Orchestrate · Top 16%{achievements===5 && <><br/>★ Oracle Agentic AI & HackerRank SQL certified</>}</div>}
  </aside>
}

