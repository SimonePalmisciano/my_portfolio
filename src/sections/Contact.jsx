function Contact() {
    return (
        <section id="contact">
            <div className="container">
                <header>
                    <h2>Contatti</h2>
                    <p>Hai un progetto in mente? Scrivimi, mi farà piacere sentirti!</p>
                </header>
                <a className="contact-email" href="mailto:simonepalmisciano11@gmail.com">
                    <i className="bi bi-envelope-fill" aria-hidden="true" />
                    simonepalmisciano11@gmail.com
                </a>
                <div className="contact-socials" aria-label="Profili social">
                    <a
                        className="contact-social-link"
                        href="https://github.com/SimonePalmisciano"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-github" aria-hidden="true" />
                        GitHub
                    </a>
                    <a
                        className="contact-social-link"
                        href="https://www.linkedin.com/in/simone-palmisciano-a46336285"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-linkedin" aria-hidden="true" />
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    )
}
export default Contact