import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const questions = [
    {
        q: "Quanto tempo demora um website?",
        a: "Depende da complexidade do projeto, mas normalmente entre duas e seis semanas."
    },
    {
        q: "O website funciona em telemóveis?",
        a: "Sim. Todos os websites são totalmente responsivos."
    },
    {
        q: "Também faz manutenção?",
        a: "Sim. Podemos acompanhar o website após a publicação."
    },
    {
        q: "Posso atualizar os conteúdos?",
        a: "Sim. Dependendo do projeto poderá atualizar facilmente os conteúdos."
    }
];

const FAQ = () => {

    const [open, setOpen] = useState(0);

    return (

        <section className="faq-lojas">

            <div className="container">

                <div className="sectionHeading animate-on-scroll">

                    <span>Perguntas Frequentes</span>

                    <h2>
                        Algumas dúvidas comuns.
                    </h2>

                </div>

                <div className="faqList">

                    {questions.map((item, index) => (

                        <article
                            key={item.q}
                            className="faqItem"
                        >

                            <button
                                onClick={() => setOpen(index === open ? -1 : index)}
                            >

                                {item.q}

                                {open === index ? <FiMinus /> : <FiPlus />}

                            </button>

                            {open === index && (

                                <p>

                                    {item.a}

                                </p>

                            )}

                        </article>

                    ))}

                </div>

            </div>

        </section>

    );

};

export default FAQ;