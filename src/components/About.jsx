import '../styles/About.css'

export default function About(props){
    return (
        <section ref={props.aboutSection} className="about-section">
            <header className="section-header">
                ABOUT
            </header>
            <section className="main-about">
                <h2>Hello World !</h2>
                <h3>
                    <span>
                        I'm Javad Mammadaliyev, a Computer Science student at the University of Calgary, expecting to graduate in May 2028.
                        I build full-stack applications and AI systems with tools including React, TypeScript, Django, and PyTorch.
                    </span>

                    <span>
                        My projects include Aither, an AI therapy assistant I showcased at CUCAI, and UniFind, a platform helping students
                        discover universities and programs. I also lead AI development for Merto.ai, an agent supporting customer interactions
                        and sales workflows for car dealerships.
                    </span>

                    <span>
                        From building banking tools at Kapital Bank to leading student AI projects and shaping features with Tech Start,
                        I enjoy turning ideas into useful software and collaborating with teams to bring it to life.
                    </span>
                </h3>
            </section>
        </section>
    )
}
