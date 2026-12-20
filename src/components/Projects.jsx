import { useState } from 'react'
import Interview from './Interview'

const features = {
  'Job matching': 'I used MiniLM to represent resumes and job descriptions as 384-dimensional vectors. Combining cosine similarity with weighted rules lets CareerPilot explain each match.',
  Interviews: 'Candidates can practise in text, audio or video. I used Whisper to transcribe spoken answers and Groq to adapt the interview as it progresses.',
  Backend: 'I added JWT authentication, rate limiting and caching to the FastAPI backend. I deployed CareerPilot on Vercel and Render.',
}

export default function Projects() {
  const [active, select] = useState('Try it')
  return <section id="projects">
    <h2>Selected projects<em>.</em></h2>
    <article className="feature">
      <div><small>01 / Featured project</small><h3>CareerPilot AI</h3>
        <p>CareerPilot analyses a resume, highlights skill gaps and explains why a job fits. Candidates can practise with adaptive text, audio or video interviews.</p>
        <p>Switching from PyTorch to INT8 ONNX Runtime cut peak memory by <strong>80%</strong> and made cold inference <strong>36× faster</strong> in my local benchmarks.</p>
        <p className="stack">React · FastAPI · PostgreSQL · LangChain · Groq · Whisper · MiniLM</p>
        <a className="btn hot" href="https://careerpilot-ai-ashen-six.vercel.app/login">Live demo ↗</a>
      </div>
      <div className="explore">
        <div>{['Try it', ...Object.keys(features)].map(name => <button key={name} aria-pressed={active===name} onClick={() => select(name)}>{name}</button>)}</div>
        <div hidden={active !== 'Try it'}><Interview/></div>
        {features[active] && <p aria-live="polite">{features[active]}</p>}
      </div>
    </article>
    <div className="pair">
      <article id="codemind"><small>02 / Code intelligence</small><h3>CodeMind</h3>
        <p>Ask a question about a repository. My retrieval pipeline splits the code into chunks, finds relevant snippets with FAISS and passes them to Groq to ground the answer.</p>
        <p className="stack">Python · LangChain · FAISS · Groq · Streamlit</p>
        <div className="actions"><a href="https://codemind6969.streamlit.app/">Live demo ↗</a>
        <a href="https://github.com/dhimanharman866-bit/Code-mind">GitHub ↗</a></div></article>
      <article id="automl"><small>03 / Machine learning</small><h3>AutoML Pipeline</h3>
        <p>Upload a CSV and choose a target column. The pipeline trains a model, reports evaluation metrics and exposes predictions through a FastAPI endpoint.</p>
        <p className="stack">Python · FastAPI · Scikit-learn · Streamlit · Pandas</p>
      </article>
    </div>
  </section>
}
