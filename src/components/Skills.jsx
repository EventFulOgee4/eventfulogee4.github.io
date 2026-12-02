import '../styles/Skills.css'

const groups = [
    { title: 'Languages', skills: ['Java', 'Python', 'C/C++', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Assembly'] },
    { title: 'Databases', skills: ['MySQL', 'PostgreSQL'] },
    { title: 'Frameworks & Libraries', skills: ['React.js', 'Node.js', 'JUnit', 'Django', 'PyTorch', 'Spring Boot', 'NumPy', 'scikit-learn', 'TensorFlow', 'Tailwind CSS'] },
    { title: 'Developer Tools', skills: ['Git', 'Docker', 'VS Code', 'Visual Studio', 'PyCharm', 'IntelliJ', 'Eclipse', 'Vite', 'Excel'] },
]

export default function Skills(props) {
    return (
        <section ref={props.skillsSection} className="skills-section">
            <header className="section-header">SKILLS</header>
            <div className="main-skills">
                {groups.map(({ title, skills }) => (
                    <div className="skill-group" key={title}>
                        <h2 className="skill-group-label">{title}</h2>
                        <ul className="skill-row skill-list">
                            {skills.map((skill) => <li className="skill-badge" key={skill}>{skill}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}
