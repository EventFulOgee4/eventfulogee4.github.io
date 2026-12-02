import '../styles/Projects.css'

const projects = [
    {
        title: 'Aither', date: 'Oct. 2025 – Present',
        description: 'A full-stack AI therapy assistant with real-time conversations, multi-session chat memory, and user tracking. Integrated PyTorch emotion-detection models improved response relevance by approximately 30% in subjective testing. Showcased at CUCAI.',
        tags: ['React', 'Django', 'PyTorch', 'PostgreSQL'],
        url: 'https://github.com/EventFulOgee4/Aither',
    },
    {
        title: 'UniFind', date: 'Aug. 2026 – Present',
        description: 'An AI-powered platform in development that helps students discover universities and programs based on their academic background, preferences, and career goals. Combines a responsive frontend and Django REST API to centralize admissions, deadlines, and scholarship information.',
        tags: ['React', 'TypeScript', 'Django', 'Anthropic API', 'PostgreSQL', 'Tailwind CSS'],
    },
    {
        title: 'EngMaster', date: 'Aug. 2025',
        description: 'An AI-powered project idea generator using the Claude API to produce ideas in under two seconds, with structured, step-by-step project guides.',
        tags: ['React', 'Anthropic API', 'Git', 'CSS'],
        url: 'https://github.com/EventFulOgee4/EngMaster',
    },
]

export default function Projects(props) {
    return (
        <section ref={props.projectsSection} className="projects-section">
            <header className="section-header">PROJECTS</header>
            <div className="projects-grid">
                {projects.map((project) => {
                    const Wrapper = project.url ? 'a' : 'article'
                    const linkProps = project.url ? { href: project.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `View ${project.title} on GitHub` } : {}
                    return (
                        <Wrapper key={project.title} className="project-link" {...linkProps}>
                            <div className="project-container">
                                <h2 className="project-title">{project.title}</h2>
                                <p className="project-date">{project.date}</p>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag) => <span key={tag} className="project-tag">{tag}</span>)}
                                </div>
                                {project.url && <span className="project-github-hint">View on GitHub</span>}
                            </div>
                        </Wrapper>
                    )
                })}
            </div>
        </section>
    )
}
