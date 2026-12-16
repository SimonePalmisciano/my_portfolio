import { Link } from "react-router";
import { projects } from "../data/projects.js";

function Projects() {
    return (
        <section id="projects">
            <div className="container">
                <header>
                    <h2>PROGETTI</h2>
                    <p>i miei progetti sviluppati in team e singolarmente</p>
                </header>

                <div className="projects-section">
                    {projects.map((project) => (
                        <article className="project-card" key={project.id}>
                            <header className="project-card-header">
                                <h3>{project.nome}</h3>
                                <p className="project-short-description">{project.short_description}</p>
                            </header>

                            <div className="project-card-layout">
                                <div className="project-card-visual">
                                    <Link
                                        className="project-card-image-link"
                                        to={`/project/${encodeURIComponent(project.id)}`}
                                        aria-label={`Apri il progetto ${project.nome}`}
                                    >
                                        <img src={project.imgHome} alt={`${project.nome} - schermata iniziale`} />
                                    </Link>
                                    <Link className="btn" to={`/project/${encodeURIComponent(project.id)}`}>
                                        Scopri di più
                                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                                    </Link>
                                </div>

                                <div className="project-card-content">
                                    <p className="text-white project-description">{project.description}</p>
                                    <ol className="project-detail-list">
                                        {project.detail_list.map((detail, index) => (
                                            <li key={`${project.id}-${index}`}>
                                                <small>
                                                    {detail}
                                                </small>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;