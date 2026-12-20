import CommandPalette from './components/CommandPalette'
import HeroConsole from './components/HeroConsole'
import Projects from './components/Projects'

const github = 'https://github.com/dhimanharman866-bit'
const skills = {
  Languages: 'Python, C++, C, JavaScript, SQL',
  'Backend & web': 'FastAPI, REST, JWT, PostgreSQL, SQLAlchemy, React',
  'Inference & media': 'ONNX Runtime, MiniLM, Whisper, FFmpeg',
  'AI systems': 'LangGraph, LangChain, FAISS, RAG, embeddings, Groq, Gemini, LangSmith',
  'Machine learning': 'Scikit-learn, NumPy, Pandas, Matplotlib',
  Tools: 'Git, GitHub, Colab, Jupyter, VS Code',
}

export default function App() {
  return <>
    <CommandPalette />
    <header id="hero">
      <a className="brand" href="#hero"><i/>HD</a>
      <nav><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
      <button className="shortcut" aria-label="Open command palette" onClick={() => window.dispatchEvent(new Event('open-command-palette'))}>Ctrl K</button>
      <a className="btn" href="/Harmanpreet_Dhiman_Resume.pdf" download>Resume ↓</a>
    </header>
    <main>
      <section id="about">
        <div>
          <small><b className="dot"/> Open to work</small>
          <h1>Harmanpreet<br/>Dhiman<em>.</em></h1>
          <h3>Backend & AI Engineer</h3>
          <p>I build APIs and AI applications with Python, FastAPI and LangGraph. I’m a final-year computer science student in Hoshiarpur, India.</p>
          <div className="actions"><a className="btn hot" href="#projects">View projects ↓</a><a href={github}>GitHub ↗</a><a href="https://leetcode.com/u/Harmannn/">LeetCode ↗</a></div>
        </div>
        <HeroConsole skills={skills}/>
      </section>
      <Projects/>
      <section id="experience" className="split">
        <h2>Experience</h2>
        <div><small>Summer 2026</small><h3>AI/ML Intern · DIC MDART</h3>
        <p>I built the LangGraph and LangChain workflows for a rural healthcare assistant. My code coordinated retrieval, symptom evaluation and response generation alongside a rule-based safety layer.</p>
        <h3>HackerRank Orchestrate</h3>
        <p>I built and deployed AI agents in two national 24-hour hackathons. I placed #593 of 1,983 in August 2026 and #492 of 3,062 in September, reaching the top 16%.</p></div>
      </section>
      <section id="skills" className="split"><div><h2>Toolkit</h2><p>200+ coding problems solved,<br/>including 32 in SQL.</p></div>
        <dl>{Object.entries(skills).map(([title, list]) => <div key={title}><dt>{title}</dt><dd>{list}</dd></div>)}</dl>
      </section>
      <section id="education" className="split"><h2>Education</h2>
        <div><small>2023 — 2027</small><h3>B.E. Computer Science & Engineering</h3>
        <p>UIET, Panjab University · Hoshiarpur Regional Campus<br/>CGPA 7.09/10 · Class 12 (HPBSE) 88%</p>
        <h3>Certifications</h3><p>Oracle Certified Foundations Associate in Agentic AI · July 2026 – July 2028<br/>HackerRank SQL (Intermediate) · July 2026</p></div>
      </section>
    </main>
    <footer id="contact"><h2>Get in touch<em>.</em></h2><a href="mailto:dhimanharman866@gmail.com">dhimanharman866@gmail.com ↗</a><a href="#hero">Back to top ↑</a></footer>
  </>
}
