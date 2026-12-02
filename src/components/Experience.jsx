import '../styles/Experience.css'

const groups = [
    { title: 'Work Experience', entries: [
        { company: 'University of Calgary', role: 'Product Member — Tech Start', date: 'Oct. 2026 – Present', location: 'Calgary, AB', bullets: ['Collaborate with a student team to define software features and development milestones.', 'Review prototypes with teammates and use their feedback to prioritize improvements.'] },
        { company: 'Alesk A. E. Inc. Consulting', role: 'Accounting Assistant', date: 'Jun. 2026 – Oct. 2026', location: 'Calgary, AB', bullets: ['Used Microsoft Excel to record and track company expenses.', 'Organized and updated expense records to make spending easier to review.'] },
        { company: 'Kapital Bank', role: 'Software Developer Intern', date: 'Jun. 2022 – Sep. 2022', location: 'Baku, Azerbaijan', bullets: ['Developed and maintained internal banking tools used by 100+ employees, improving operational efficiency.', 'Improved code reliability by implementing automated testing, reducing bugs by approximately 20%.'] },
    ] },
    { title: 'Leadership Experience', entries: [
        { company: 'University of Calgary', role: 'AI Lead Engineer — Merto.ai', date: 'Nov. 2026 – Present', location: 'Calgary, AB', bullets: ['Lead AI development for Merto.ai, an AI agent designed to support customer interactions and sales workflows for car dealerships.', 'Coordinate AI development with the project team, translating product requirements into technical tasks and implementation priorities.'] },
        { company: 'University of Calgary', role: 'Project Manager — Artificial Intelligence Club', date: 'Oct. 2025 – Apr. 2026', location: 'Calgary, AB', bullets: ['Led a team of 4–5 students in developing AI-based applications and research projects.', 'Managed project timelines and task delegation, achieving 100% on-time delivery across multiple projects.', 'Presented and showcased Aither at CUCAI (Canadian Undergraduate Conference on AI), demonstrating real-world application of AI systems.'] },
    ] },
]

export default function Experience(props) {
    return (
        <section ref={props.experienceSection} className="experience-section">
            <header className="section-header">EXPERIENCE</header>
            {groups.map((group) => (
                <div key={group.title}>
                    <h2 className="experience-group-title">{group.title}</h2>
                    {group.entries.map((entry) => (
                        <article className="experience-card" key={entry.role}>
                            <div className="experience-header">
                                <div>
                                    <h3 className="experience-company">{entry.company}</h3>
                                    <p className="experience-role">{entry.role}</p>
                                    <p className="experience-location">{entry.location}</p>
                                </div>
                                <span className="experience-date">{entry.date}</span>
                            </div>
                            <ul className="experience-bullets">
                                {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            ))}
        </section>
    )
}
