import { FiArrowRight } from "react-icons/fi";

const CTA = () => {
    return (
        <section className="cta">

            <div className="container">

                <div className="ctaCard">

                    <span className="sectionEyebrow">
                        Análise Gratuita
                    </span>

                    <h2>
                        Cada dia sem um website profissional é uma oportunidade perdida de conquistar novos clientes.
                    </h2>

                    <p>
                        Vamos conversar sobre o seu negócio. Teremos todo o gosto em analisar
                        gratuitamente o seu website ou a sua presença online e apresentar
                        sugestões para melhorar os seus resultados.
                    </p>

                    <a
                        href="#contacto"
                        className="ctaButton"
                    >
                        Solicitar análise gratuita
                        <FiArrowRight />
                    </a>

                </div>

            </div>

        </section>
    );
};

export default CTA;