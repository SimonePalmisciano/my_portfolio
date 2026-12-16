import { useState } from "react";
import { Link, useParams } from "react-router";
import { projects } from "../data/projects.js";

function ProjectDetail() {
    const { projectId } = useParams();
    const project = projects.find((item) => item.id === projectId);
    const [carouselState, setCarouselState] = useState({ projectId, index: 0 });

    if (!project) {
        return (
            <section id="project-detail">
                <div className="container">
                    <div className="project-detail-not-found">
                        <h1>Progetto non trovato</h1>
                        <Link className="project-detail-back" to="/#projects">
                            Torna ai progetti
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    const images = Object.entries(project)
        .filter(([key, value]) => key.startsWith("img") && typeof value === "string")
        .map(([key, src]) => ({
            src,
            label: key.slice(3),
        }));

    const activeImageIndex = carouselState.projectId === projectId ? carouselState.index : 0;

    const changeImage = (direction) => {
        setCarouselState({
            projectId,
            index: (activeImageIndex + direction + images.length) % images.length,
        });
    };

    return (
        <section id="project-detail">
            <div className="container">
                <Link className="project-detail-back" to="/#projects">
                    <i className="bi bi-arrow-left" aria-hidden="true" /> Torna ai progetti
                </Link>

                <header className="project-detail-heading">
                    <p className="project-detail-short-description">{project.short_description}</p>
                    <h1>{project.nome}</h1>
                </header>

                {images.length > 0 && (
                    <div className="project-carousel" aria-label={`Immagini di ${project.nome}`}>
                        <div className="project-carousel-image">
                            <img
                                src={images[activeImageIndex].src}
                                alt={`${project.nome} - ${images[activeImageIndex].label}`}
                            />
                        </div>
                        {images.length > 1 && (
                            <>
                                <button
                                    className="project-carousel-control project-carousel-previous"
                                    type="button"
                                    onClick={() => changeImage(-1)}
                                    aria-label="Immagine precedente"
                                >
                                    <i className="bi bi-chevron-left" aria-hidden="true" />
                                </button>
                                <button
                                    className="project-carousel-control project-carousel-next"
                                    type="button"
                                    onClick={() => changeImage(1)}
                                    aria-label="Immagine successiva"
                                >
                                    <i className="bi bi-chevron-right" aria-hidden="true" />
                                </button>
                                <div className="project-carousel-indicators" aria-label="Seleziona immagine">
                                    {images.map((image, index) => (
                                        <button
                                            key={image.src}
                                            className={index === activeImageIndex ? "active" : ""}
                                            type="button"
                                            onClick={() => setCarouselState({ projectId, index })}
                                            aria-label={`Mostra immagine ${index + 1}: ${image.label}`}
                                            aria-current={index === activeImageIndex ? "true" : undefined}
                                        />
                                    ))}
                                </div>
                                <p className="project-carousel-count" aria-live="polite">
                                    {activeImageIndex + 1} / {images.length}
                                </p>
                            </>
                        )}
                    </div>
                )}

                <div className="project-detail-description">
                    <h2>Descrizione</h2>
                    <p>{project.description}</p>
                </div>
            </div>
        </section>
    );
}

export default ProjectDetail;
