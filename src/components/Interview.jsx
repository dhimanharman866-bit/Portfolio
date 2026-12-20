import { useState } from 'react'

const questions = [
  {
    prompt: 'Resume analysis feels slow. What would you measure first?',
    choices: ['Number of API routes', 'Time spent in each processing step', 'Size of the React bundle'],
    correct: 1,
    reason: 'Timing parsing, model calls and database writes separately reveals where the request spends its time.',
  },
  {
    prompt: 'Two candidates share a browser. How should the API decide whose history to return?',
    choices: ['Use the verified identity from the token', 'Read the displayed profile name', 'Use the last login on that device'],
    correct: 0,
    reason: 'The server should validate the token and restrict the history query to that user.',
  },
  {
    prompt: 'Your model provider returns HTTP 429. What should you do?',
    choices: ['Retry immediately in a loop', 'Send parallel requests', 'Respect Retry-After and limit retries'],
    correct: 2,
    reason: 'A 429 signals rate limiting. Waiting before retrying prevents a burst of additional traffic.',
  },
]

export default function Interview() {
  const [answers, record] = useState([])
  const [step, advance] = useState(0)
  const q = questions[step]
  const choice = answers[step]
  const score = answers.filter((answer,i) => questions[i].correct === answer).length
  return <div className="quiz" aria-live="polite">
    <small>Sample interview · Backend</small>
    {q ? <>
      <progress value={answers.length} max={questions.length} aria-label="Questions answered"/>
      <h4>{step+1}. {q.prompt}</h4>
      {q.choices.map((label,i) => <button key={label} disabled={choice!=null}
        className={choice==null ? '' : i===q.correct ? 'right' : choice===i ? 'wrong' : ''}
        onClick={() => record([...answers,i])}>{'ABC'[i]}　{label}</button>)}
      {choice!=null && <>
        <p>{choice===q.correct ? 'Correct. ' : 'Best answer is '+'ABC'[q.correct]+'. '}{q.reason}</p>
        <button className="next" onClick={() => advance(step+1)}>{step===questions.length-1?'See score':'Next question'} →</button>
      </>}
    </> : <>
      <h3>{score} / {questions.length} correct</h3>
      <button onClick={() => {advance(0); record([])}}>Try again ↻</button>
    </>}
  </div>
}
