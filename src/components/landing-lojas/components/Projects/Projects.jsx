const projects = [
    {
        title: "Cloud & Crunch",
        url: "https://cloudandcrunch.com",
        category: "Alimentação",
        image: "/images/cloud-and-crunch.webp"
    },
    {
        title: "Ampyra",
        url: "https://ampyra.com",
        category: "Saúde",
        image: "/images/ampyra.webp"
    },
    {
        title: "Inbrija",
        url: "https://inbrija.com",
        category: "Saúde",
        image: "/images/inbrija.webp"
    },
    {
        title: "MCL Interactive",
        url: "https://mclinteractive.com",
        category: "Agência Digital",
        image: "/images/mcl-interactive.webp"
    },
    {
        title: "Salih Salon",
        url: "https://salihsalon.com",
        category: "Beleza",
        image: "/images/salih-salon.webp"
    },
    {
        title: "Armelle for Kids",
        url: "https://armelleforkids.com",
        category: "Educação",
        image: "/images/armelle-for-kids.webp"
    }
];

const Projects = () => {
    return (
        <section className="projects">

            <div className="container">

                <div className="sectionHeading animate-on-scroll">

                    <span>Projetos Recentes</span>

                    <h2>
                        Websites desenvolvidos para empresas nacionais e internacionais.
                    </h2>

                    <p>
                        Cada projeto é desenvolvido à medida, combinando design moderno,
                        desempenho e uma excelente experiência de utilização.
                    </p>

                </div>

                <div className="projectsGrid">

                    {projects.map((project) => (

                        <article
                            className="projectCard animate-on-scroll"
                            key={project.title}
                        >

                            <img
                                src={project.image}
                                alt={project.title}
                            />

                            <div className="projectContent">

                                <span>
                                    {project.category}
                                </span>

                                <h3>
                                    {project.title}
                                </h3>

                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Visitar Website →
                                </a>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Projects;