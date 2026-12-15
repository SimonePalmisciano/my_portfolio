import { skills } from "../data/skills";

function Skills() {

    const frontSkills = skills.slice(0, 4);

    const backSkills = skills.slice(4);

    return (
        <>
            <section id="skills">
                <div className="container">
                    <header>
                        <h2>
                            Competenze
                        </h2>
                        <p>
                            Cosa conosco e di cosa sono capace
                        </p>
                    </header>
                    <h3 className="text-center">
                        FRONT END
                    </h3>
                    <p className="text-center mt-2">
                        HTML, CSS, JavaScript e React: trasformo le idee in interfacce belle da vedere
                        e, soprattutto, facili da usare.
                    </p>
                    <div className="row">
                        <div className="skills-grid">

                            {frontSkills.map((skill) => (
                                <div className="skill" key={skill.name}>
                                    <img src={`/skills/${skill.file}`} alt={`Logo ${skill.name}`}
                                        className={skill.inverted ? 'inverted-logo' : undefined} />
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <h3 className="text-center mt-5">
                        BACK END
                    </h3>
                    <p className="text-center mt-2">
                        Express, Node.js, PHP, C# e MySQL lavorano nel backstage: server, API e dati
                        fanno funzionare tutto quello che accade dietro i pulsanti.
                    </p>
                    <div className="row">
                        <div className="skills-grid">

                            {backSkills.map((skill) => (
                                <div className="skill" key={skill.name}>
                                    <img
                                        src={`/skills/${skill.file}`}
                                        alt={`Logo ${skill.name}`}
                                        className={skill.inverted ? 'inverted-logo' : undefined}
                                    />
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Skills