const passions = [
    {
        name: "Musica",
        description: "Una colonna sonora per ogni momento della giornata.",
        icon: <i className="bi bi-music-note-beamed" />,
    },
    {
        name: "Il mio cane",
        description: "Compagno di avventure e pausa coccole obbligatoria.",
        icon: <i className="bi bi-heart-fill" />,
    },
    {
        name: "Giochi da tavola",
        description: "Strategia, dadi e rivincite da rimandare alla prossima partita.",
        icon: <i className="bi bi-dice-5" />,
    },
    {
        name: "Moto",
        description: "La libertà ha due ruote e un bel sound.",
        icon: <i className="bi bi-scooter" />,
    },
    {
        name: "Viaggi",
        description: "Scoprire posti nuovi e collezionare bei ricordi.",
        icon: <i className="bi bi-airplane-engines-fill" />,
    },
    {
        name: "Escursioni",
        description: "Zaino in spalla, sentieri da esplorare e panorami da conquistare.",
        icon: <i className="bi bi-signpost-split" />,
    },
    {
        name: "Natura",
        description: "Una boccata d'aria buona e il piacere di rallentare un po'.",
        icon: <i className="bi bi-tree-fill" />,
    },
    {
        name: "Tecnologia",
        description: "Curiosità sempre accesa: c'è sempre qualcosa di nuovo da scoprire.",
        icon: <i className="bi bi-laptop" />,
    },
    {
        name: "Videogiochi",
        description: "Un controller in mano e si parte per un'altra avventura.",
        icon: <i className="bi bi-controller" />,
    },
    {
        name: "Libri",
        description: "Qualche pagina e il mondo intorno può aspettare.",
        icon: <i className="bi bi-book-half" />,
    },
    {
        name: "Calcio",
        description: "Tifo, partite e l'immancabile commento da bordo campo.",
        icon: <i className="bi bi-trophy-fill" />,
    },
    {
        name: "Arrampicata",
        description: "Una presa alla volta, un po' più in alto.",
        icon: <i className="bi bi-arrow-up-right-circle-fill" />,
    },
    {
        name: "Corsa",
        description: "Un passo dopo l'altro, per schiarirmi le idee.",
        icon: <i className="bi bi-person-walking" />,
    },
    {
        name: "Palestra",
        description: "Costanza, allenamento e la soddisfazione di migliorarsi.",
        icon: <i className="bi bi-heart-pulse-fill" />,
    },
    {
        name: "Filosofia",
        description: "Domande profonde, risposte non sempre semplici.",
        icon: <i className="bi bi-lightbulb" />,
    },
    {
        name: "The Witcher (libri)",
        description: "Mostri, scelte difficili e il Continente: ci torno sempre volentieri.",
        icon: <i className="bi bi-shield-shaded" />,
    },
];

function Passions() {
    return (
        <section id="passions">
            <div className="container">
                <header>
                    <h2>Passioni</h2>
                    <p>
                        L'elenco è lungo: tra passioni tranquille e altre che fanno sudare,
                        ecco quelle che mi ricaricano.
                    </p>
                </header>
                <div className="box">
                    <div className="passion-featured">
                        <span className="passion-icon passion-icon-featured" aria-hidden="true">
                            <i className="bi bi-person-hearts" />
                        </span>
                        <div>
                            <p className="fw-bold fs-3 text-white">La mia passione più grande? La famiglia.</p>
                            <p>
                                Il mio posto preferito, in qualunque momento. Il resto delle
                                passioni è bellissimo, ma loro vengono prima di tutto.
                            </p>
                        </div>
                    </div>
                    <hr />
                    <p className="passion-list-intro">E poi ci sono tutte le altre!</p>
                    <ul className="passion-grid">
                        {passions.map((passion) => (
                            <li className="passion-card" key={passion.name}>
                                <span className="passion-icon" aria-hidden="true">
                                    {passion.icon}
                                </span>
                                <div>
                                    <p className="fw-bold fs-4 text-white">{passion.name}</p>
                                    <p>{passion.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Passions;
