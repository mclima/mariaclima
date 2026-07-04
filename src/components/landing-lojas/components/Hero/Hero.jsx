

const portfolio = [
    {
        title: "Padaria",
        image: "/images/lojas/preview-padaria.webp"
    },
    {
        title: "Contabilidade",
        image: "/images/lojas/preview-contabilidade.webp"
    },
    {
        title: "Florista",
        image: "/images/lojas/preview-florista.webp"
    },
    {
        title: "Loja Virtual",
        image: "/images/lojas/preview-loja-virtual.webp"
    },
    {
        title: "Advocacia",
        image: "/images/lojas/preview-advocacia.webp"
    },
    {
        title: "Clínica Dentária",
        image: "/images/lojas/preview-dental.webp"
    },
    {
        title: "Confeitaria",
        image: "/images/lojas/preview-confeitaria.webp"
    },
    {
        title: "Salão de Beleza",
        image: "/images/lojas/preview-beauty.webp"
    }
];

const Hero = () => {

    return (

        <>
            <section className="hero">

                <div className="hero__container">

                    <div className="hero__content">

                        <span className="hero__eyebrow">
                            Websites para Negócios Locais
                        </span>

                        <h1>
                            O seu negócio merece um website que inspira confiança.
                        </h1>

                        <p>
                            Crio websites modernos, rápidos e profissionais que ajudam negócios locais a transmitir confiança, destacar-se da concorrência e conquistar mais clientes.
                        </p>

                        <a
                            href="#contacto"
                            className="btn-primary"
                        >
                            Solicitar análise gratuita
                        </a>

                        <ul className="hero__benefits">

                            <li>✓ Sem compromisso</li>
                            <li>✓ Resposta em 24 horas</li>
                            <li>✓ Análise personalizada</li>

                        </ul>

                    </div>

                    <div className="hero__visual">

                        <div className="browser">

                            <img
                                src="/images/lojas/hero-restaurante.webp"
                                alt="Website para restaurante"
                                className="browser__image"
                            />

                        </div>

                    </div>

                </div>

            </section>

            <section className="portfolio-preview">

                <div className="portfolio-preview__container">

                    <h2>
                        Alguns exemplos de websites
                    </h2>

                    <div className="portfolio-grid">

                        {portfolio.map((item) => (

                            <article
                                key={item.title}
                                className="portfolio-card"
                            >

                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <h3>{item.title}</h3>

                            </article>

                        ))}

                    </div>

                </div>

            </section>

        </>

    );

};

export default Hero;