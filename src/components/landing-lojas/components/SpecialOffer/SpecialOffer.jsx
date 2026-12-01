import {
    FiCheckCircle,
    FiArrowRight
} from "react-icons/fi";

const items = [
    "Design e aparência geral",
    "Velocidade de carregamento",
    "Experiência do utilizador",
    "Compatibilidade com telemóveis",
    "Visibilidade no Google (SEO)",
    "Oportunidades de melhoria"
];

const SpecialOffer = () => {
    return (
        <section className="specialOffer">

            <div className="container">

                <div className="offerCard">

                    <div className="offerContent animate-on-scroll">

                        <span className="offerEyebrow">
                            Oferta Especial
                        </span>

                        <h2>
                            Receba gratuitamente uma análise à presença online do seu negócio.
                        </h2>

                        <p>
                            Se já tem um website, analisamos os pontos que podem ser melhorados. Se ainda não tem, mostramos-lhe como um website profissional pode ajudar a atrair mais clientes.
                        </p>

                        <div className="offerList">

                            {items.map((item) => (

                                <div
                                    key={item}
                                    className="offerItem"
                                >

                                    <FiCheckCircle />

                                    <span>{item}</span>

                                </div>

                            ))}

                        </div>

                        <a
                            href="#contacto"
                            className="offerButton"
                        >
                            Solicitar análise gratuita
                            <FiArrowRight />
                        </a>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default SpecialOffer;