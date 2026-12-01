import {
    FiCheckCircle,
    FiClock,
    FiSmartphone,
    FiSearch
} from "react-icons/fi";

const results = [
    {
        icon: <FiCheckCircle />,
        title: "Design Profissional",
        text: "Cause uma excelente primeira impressão aos seus clientes."
    },
    {
        icon: <FiClock />,
        title: "Website Rápido",
        text: "Tempos de carregamento reduzidos para uma melhor experiência."
    },
    {
        icon: <FiSmartphone />,
        title: "Compatível com Todos os Dispositivos",
        text: "Desktop, tablet e telemóvel."
    },
    {
        icon: <FiSearch />,
        title: "Preparado para SEO",
        text: "Uma boa base para ser encontrado no Google."
    }
];

export default function Results() {

    return (

        <section className="results">

            <div className="container">

                <div className="resultsLeft animate-on-scroll">

                    <span className="sectionEyebrow">
                        Porque escolher-me?
                    </span>

                    <h2>
                        Um website bonito não chega.
                    </h2>

                    <p>

                        Desenvolvemos websites rápidos, intuitivos e focados em ajudar
                        negócios locais a transmitir confiança e conquistar novos clientes.

                    </p>

                </div>

                <div className="resultsRight">

                    {results.map((item) => (

                        <article
                            key={item.title}
                            className="resultCard animate-on-scroll"
                        >

                            <div className="resultIcon">

                                {item.icon}

                            </div>

                            <div>

                                <h3>

                                    {item.title}

                                </h3>

                                <p>

                                    {item.text}

                                </p>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>

    );

}