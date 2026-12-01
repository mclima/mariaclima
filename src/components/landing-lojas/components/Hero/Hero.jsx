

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
                            Criamos websites modernos, rápidos e profissionais que ajudam negócios locais a transmitir confiança, destacar-se da concorrência e conquistar mais clientes.
                        </p>

                        <a
                            href="#contacto"
                            className="btn-primary"
                        >
                            Solicitar análise gratuita
                        </a>

                        <div className="hero__contact">
                            <a href="mailto:maria.lima.hub@gmail.com" className="hero__contact-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                                    <path d="m2 7 10 7 10-7"/>
                                </svg>
                                maria.lima.hub@gmail.com
                            </a>
                            <a href="tel:+351913593662" className="hero__contact-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                                </svg>
                                +351 91 359 3662
                            </a>
                        </div>

                        <ul className="hero__benefits">

                            <li>✓ Sem compromisso</li>
                            <li>✓ Resposta em 24 horas</li>
                            <li>✓ Análise personalizada</li>

                        </ul>

                    </div>

                    <div className="hero__visual">

                        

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