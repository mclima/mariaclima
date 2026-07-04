import {
    FiTrendingUp,
    FiSmartphone,
    FiSearch,
    FiClock,
    FiShield,
    FiUsers
} from "react-icons/fi";

const items = [
    {
        icon: <FiUsers />,
        title: "Mais Clientes",
        text: "Transforme visitantes em clientes através de um website profissional."
    },
    {
        icon: <FiShield />,
        title: "Mais Confiança",
        text: "Cause uma excelente primeira impressão e fortaleça a credibilidade da sua empresa."
    },
    {
        icon: <FiSearch />,
        title: "Maior Visibilidade",
        text: "Seja encontrado por potenciais clientes quando pesquisam os seus serviços."
    },
    {
        icon: <FiSmartphone />,
        title: "Compatível com Telemóveis",
        text: "O seu website funciona perfeitamente em qualquer dispositivo."
    },
    {
        icon: <FiClock />,
        title: "Disponível 24 Horas",
        text: "O seu negócio continua visível mesmo quando a sua empresa está encerrada."
    },
    {
        icon: <FiTrendingUp />,
        title: "Crescimento",
        text: "Um website bem desenvolvido ajuda o seu negócio a crescer online."
    }
];

const WhyWebsite = () => {
    return (
        <section className="whyWebsite">

            <div className="container">

                <div className="sectionHeading animate-on-scroll">

                    <span>
                        Porque investir num website?
                    </span>

                    <h2>
                        O seu website é o primeiro contacto que muitos clientes terão com a sua empresa.
                    </h2>

                    <p>
                        Um website profissional transmite confiança, aumenta a visibilidade
                        e ajuda a conquistar novos clientes todos os dias.
                    </p>

                </div>

                <div className="whyGrid">

                    {items.map((item) => (

                        <article
                            key={item.title}
                            className="whyCard animate-on-scroll"
                        >

                            <div className="whyIcon">
                                {item.icon}
                            </div>

                            <h3>
                                {item.title}
                            </h3>

                            <p>
                                {item.text}
                            </p>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default WhyWebsite;