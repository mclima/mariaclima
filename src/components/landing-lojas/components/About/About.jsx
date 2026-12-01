import {
    FiAward,
    FiCode,
    FiMonitor
} from "react-icons/fi";

const About = () => {
    return (
        <section className="about-lojas">

            <div className="container">

                <div className="aboutGrid">

                    <div className="aboutImage">

                        <img
                            src="/images/Maria-Lima.webp"
                            alt="Maria Clara Lima"
                        />

                    </div>

                    <div className="aboutContent">

                        <span className="sectionEyebrow">
                            Sobre Mim
                        </span>

                        <h2>
                            Olá, sou a Maria Clara Lima.
                        </h2>

                        <p>
                            Sou Web Developer e ajudamos negócios locais a criar websites
                            modernos, rápidos e profissionais que inspiram confiança e
                            ajudam a conquistar novos clientes.
                        </p>

                        <p>
                            Cada projeto é desenvolvido de forma personalizada, tendo em
                            conta os objetivos do cliente, a identidade da marca e a melhor
                            experiência possível para quem visita o website.
                        </p>

                        <div className="aboutFeatures">

                            <div className="feature">

                                <FiCode />

                                <div>

                                    <h4>Desenvolvimento Personalizado</h4>

                                    <p>
                                        Websites desenvolvidos à medida do seu negócio.
                                    </p>

                                </div>

                            </div>

                            <div className="feature">

                                <FiMonitor />

                                <div>

                                    <h4>Design Moderno</h4>

                                    <p>
                                        Layouts elegantes, rápidos e totalmente responsivos.
                                    </p>

                                </div>

                            </div>

                            <div className="feature">

                                <FiAward />

                                <div>

                                    <h4>Experiência Internacional</h4>

                                    <p>
                                        Desenvolvimento de websites para empresas de vários setores.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default About;