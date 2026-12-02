import { useEffect, useState } from 'react'
import { OrbitArt, ProjectArt } from './components/PortfolioArt'

const resume = `${import.meta.env.BASE_URL}Javad_Mammadaliyev_Resume.pdf`
const github = 'https://github.com/EventFulOgee4'
const links = [['Projects', 'projects'], ['Experience', 'experience'], ['About', 'about'], ['Skills', 'skills'], ['Contact', 'contact']]
const projects = [
  { name: 'Aither', type: 'AI / FULL-STACK', date: 'Oct 2025 — Present', description: 'Emotion-aware conversations, built with care.', detail: 'A full-stack AI therapy assistant with real-time responses, emotion detection, multi-session chat memory, and structured PostgreSQL storage.', tags: ['React', 'Django', 'PyTorch', 'PostgreSQL'], outcome: 'Presented at CUCAI', note: 'Canadian Undergraduate Conference on AI', repo: 'Aither', featured: true },
  { name: 'EngMaster', type: 'GENERATIVE AI', date: 'Aug 2025', description: 'Turn technical skills into your next project.', detail: 'An AI-powered idea generator that uses Claude to create structured, step-by-step engineering project guides.', tags: ['React', 'Anthropic API', 'Git', 'CSS'], outcome: '<2s', note: 'Project idea response time', repo: 'EngMaster' },
  { name: 'UniFind', type: 'AI / FULL-STACK', date: 'Aug 2026 — Present', description: 'Find the university that fits your future.', detail: 'Developing an AI-powered platform that matches universities and programs to students’ academic backgrounds, preferences, and career goals. A responsive React and TypeScript frontend and Django REST API centralize admissions, deadlines, and scholarship information.', tags: ['React', 'TypeScript', 'Django', 'Anthropic API', 'PostgreSQL', 'Tailwind CSS'], outcome: 'In development', note: 'University and program discovery' },
]
const skills = [
  ['01', 'Languages', ['Python', 'JavaScript', 'TypeScript', 'Java', 'C / C++', 'Assembly', 'HTML / CSS']],
  ['02', 'Frameworks & libraries', ['React', 'Django', 'PyTorch', 'Scikit-Learn', 'Spring Boot', 'Node.js', 'NumPy', 'TensorFlow', 'Tailwind CSS']],
  ['03', 'Data & developer tools', ['PostgreSQL', 'MySQL', 'Git', 'Docker', 'JUnit', 'Vite', 'VS Code', 'Visual Studio', 'PyCharm', 'IntelliJ', 'Eclipse', 'Excel']],
]
function Arrow({ down = false }) { return <span aria-hidden="true">{down ? '↓' : '↗'}</span> }
function SectionTitle({ number, label, title, children }) { return <div className="section-heading"><div><p className="eyebrow"><span>{number} /</span> {label}</p><h2>{title}</h2></div>{children}</div> }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const elements = document.querySelectorAll('.section-heading, .project-card, .experience-row, .education, .skill-row, .contact > h2')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('reveal-in')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })
    elements.forEach(element => observer.observe(element))
    return () => {
      observer.disconnect()
      elements.forEach(element => element.classList.remove('reveal-in'))
    }
  }, [])
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-15% 0px -55% 0px' })
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const close = event => { if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus() } }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="header-inner">
      <a className="wordmark" href="#home" aria-label="Javad Mammadaliyev, home" onClick={() => setMenuOpen(false)}>jm<span>.</span></a>
      <button id="menu-toggle" className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close −' : 'Menu +'}</button>
      <nav id="navigation" aria-label="Main navigation" className={menuOpen ? 'navigation open' : 'navigation'}>{links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-resume" href={resume} download>Résumé <Arrow down /></a></nav>
    </div></header>
    <main id="main" className="container">
      <section className="hero" id="home">
        <div className="hero-top"><p className="eyebrow">SOFTWARE DEVELOPMENT & APPLIED AI</p><span className="location">Calgary, AB · Canada</span></div>
        <OrbitArt /><p className="hero-intro">Hi, I’m Javad Mammadaliyev.</p>
        <h1>Curiosity in.<br /><span>Real-world impact.</span></h1>
        <div className="hero-bottom"><p>I build full-stack applications and AI systems with React, TypeScript, Django, and PyTorch. Computer Science at the University of Calgary, graduating in May 2028.</p><div className="hero-actions"><a className="button primary" href="#projects">Explore my work <Arrow down /></a><a className="text-link" href={resume} download>Download résumé <Arrow /></a></div></div>
        <div className="hero-foot"><span>DEVELOPER. BUILDER. CONTINUOUS LEARNER.</span><a href="#projects">SCROLL TO EXPLORE <Arrow down /></a></div>
      </section>
      <section id="projects" className="section">
        <SectionTitle number="01" label="SELECTED WORK" title="Ideas, put into practice."><a className="text-link" href={github} target="_blank" rel="noreferrer">All repositories <Arrow /></a></SectionTitle>
        <div className="project-grid">{projects.map((project, index) => <article key={project.name} className={`project-card ${project.featured ? 'featured' : ''}`}>
          <div className="project-top"><span className="eyebrow">{project.type}</span><span className="project-number">0{index + 1}</span></div>
          <ProjectArt name={project.name} /><div className="project-body"><div><p className="project-date">{project.date}</p><h3>{project.name}</h3><p className="project-subtitle">{project.description}</p><p className="muted">{project.detail}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="project-result"><strong>{project.outcome}</strong><span>{project.note}</span>{project.featured && <p>~30% improvement in response relevance in subjective testing.</p>}</div></div>
          {project.repo && <a className="project-link" href={`${github}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}>View source on GitHub <Arrow /></a>}
        </article>)}</div>
      </section>
      <section id="experience" className="section">
        <SectionTitle number="02" label="EXPERIENCE & LEADERSHIP" title="Building beyond the classroom." />
        <article className="experience-row"><div className="experience-meta"><span className="eyebrow">LEADERSHIP</span><p>Nov 2026 — Present</p><span>Calgary, AB</span></div><div><h3>AI Lead Engineer — Merto.ai</h3><p className="organization">University of Calgary</p><ul><li>Lead AI development for an agent supporting customer interactions and sales workflows for car dealerships.</li><li>Coordinate AI development with the project team, translating product requirements into technical tasks and implementation priorities.</li></ul></div></article>
        <article className="experience-row"><div className="experience-meta"><span className="eyebrow">PRODUCT</span><p>Oct 2026 — Present</p><span>Calgary, AB</span></div><div><h3>Product Member — Tech Start</h3><p className="organization">University of Calgary</p><ul><li>Collaborate with a student team to define software features and development milestones.</li><li>Review prototypes with teammates and use their feedback to prioritize improvements.</li></ul></div></article>
        <article className="experience-row"><div className="experience-meta"><span className="eyebrow">OPERATIONS</span><p>Jun 2026 — Oct 2026</p><span>Calgary, AB</span></div><div><h3>Accounting Assistant</h3><p className="organization">Alesk A. E. Inc. Consulting</p><ul><li>Used Microsoft Excel to record and track company expenses.</li><li>Organized and updated expense records to make spending easier to review.</li></ul></div></article>
        <article className="experience-row"><div className="experience-meta"><span className="eyebrow">LEADERSHIP</span><p>Oct 2025 — Apr 2026</p><span>Calgary, AB</span></div><div><h3>Project Manager</h3><p className="organization">Artificial Intelligence Club · University of Calgary</p><ul><li>Led a team of 4–5 students developing AI applications and research projects.</li><li>Managed timelines and task delegation, delivering 100% of projects on time.</li><li>Presented and showcased Aither at the Canadian Undergraduate Conference on AI.</li></ul></div></article>
        <article className="experience-row"><div className="experience-meta"><span className="eyebrow">ENGINEERING</span><p>Jun 2022 — Sep 2022</p><span>Baku, Azerbaijan</span></div><div><h3>Software Developer Intern</h3><p className="organization">Kapital Bank</p><ul><li>Developed and maintained internal banking tools used by 100+ employees.</li><li>Implemented automated testing, reducing bugs by approximately 20%.</li></ul></div></article>
      </section>
      <section id="about" className="section about-grid"><div><SectionTitle number="03" label="A LITTLE ABOUT ME" title="Driven by the how. And the why." /><p className="about-copy">I’m a Computer Science student at the University of Calgary, expecting to graduate in May 2028. My projects include Aither, an AI therapy assistant I showcased at CUCAI, and UniFind, a platform helping students discover universities and programs.</p><p className="muted">I lead AI development for Merto.ai, an agent supporting customer interactions and sales workflows for car dealerships. From building banking tools at Kapital Bank to leading student AI projects and shaping features with Tech Start, I enjoy collaborating with teams to turn ideas into useful software.</p></div><aside className="education" id="education"><p className="eyebrow">EDUCATION</p><span className="education-mark" aria-hidden="true">UCalgary<span>↗</span></span><h3>University of Calgary</h3><p>Bachelor of Science<br />Computer Science</p><div className="education-bottom"><span>Sep 2024 — May 2028</span><span>Calgary, AB</span></div></aside></section>
      <section id="skills" className="section"><SectionTitle number="04" label="TOOLKIT" title="The tools behind the work." /><div className="skills-list">{skills.map(([number, title, items]) => <div className="skill-row" key={title}><div><span className="skill-number">{number}</span><h3>{title}</h3></div><div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section>
      <section id="contact" className="section contact"><p className="eyebrow">05 / GET IN TOUCH</p><h2>Good things start<br />with a conversation<span>.</span></h2><div className="contact-bottom"><a className="email-link" href="mailto:cavadmamedaliev@gmail.com">cavadmamedaliev@gmail.com <Arrow /></a><div className="social-links"><a href="https://www.linkedin.com/in/javad-mammadaliyev-a00700334/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><a href={github} target="_blank" rel="noreferrer">GitHub <Arrow /></a></div></div></section>
    </main><footer className="site-footer container"><span>© {new Date().getFullYear()} Javad Mammadaliyev</span><span>Built with curiosity. In Calgary.</span><a href="#home">Back to top ↑</a></footer>
  </>
}
