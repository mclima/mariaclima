const testimonials = [
        {
        name: "Founder",
        company: "Armelle For Kids",
        text: "A Maria não é apenas uma pessoa maravilhosa com os seus melhores interesses em mente, ela é também uma programadora web que não desiste até que tudo esteja bem com o seu website. Ela é conhecedora, criativa, técnica, flexível e de mente aberta. Não há dúvida de que ela é a profissional a contratar para o seu website!"
    },
    {
        name: "Owner",
        company: "Salih Salon",
        text: "Estou excecionalmente feliz com o website que a Maria criou para o meu salão em Nova Iorque. Ela entregou um site bonito que falava diretamente ao estilo e essência do meu negócio. Era muito importante para mim que o website capturasse a filosofia pessoal que trago ao meu próprio negócio. O trabalho da Maria foi perfeito em todos os aspetos. Desde então, recebi feedback muito positivo sobre o meu website dos meus clientes."
    },
    {
        name: "Project Manager",
        company: "Taproot Foundation",
        text: "A Maria entrou no projeto e escreveu todo o código para um website de 19 páginas, ajudando-nos a cumprir o prazo. Trabalhou dentro de um cronograma apertado de 2 meses e foi além ao desenvolver um formulário online. Entregou um produto web de alto nível sob condições urgentes."
    },
    {
        name: "Founder",
        company: "Merakode",
        text: "A Maria é mais do que uma programadora front-end. Criou várias funções no Google Cloud para autogerar e enviar emails dinâmicos, ajudou a desenhar um projeto e é sempre agradável trabalhar com ela. Espero trabalhar com a Maria novamente num futuro muito próximo!"
    },
    {
    name: "Attorney",
    company: "Eckerle Law",
    text: "A Maria refez o meu blog. Adorei. Ela compreendeu imediatamente a minha estética e acertou na funcionalidade, o que foi fantástico. Ela também domina a parte de programação e foi extremamente diligente até que tudo fosse testado e retestado. Esta combinação é muito rara, por isso estou feliz por tê-la encontrado."
},
     {
        name: "Art Director",
        company: "Publishers Clearing House",
        text: "O código da Maria é sempre conciso e magistralmente organizado. Ela traduz designs para código com facilidade e vai além do esperado. Opera vários passos à frente para produzir experiências impecáveis, limpas e compatíveis. Recomendaria sempre."
    },
     {
        name: "General Manager",
        company: "Plus2SD",
        text: "A Maria demonstrou uma compreensão profunda tanto do caso de negócio como da tecnologia. Ela é mais do que apenas uma programadora - é uma aprendiz ao longo da vida que traz uma perspetiva valiosa. Poucos programadores são tão flexíveis, confiáveis e produtivos quanto a Maria."
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials">

            <div className="container">

                <div className="sectionHeading animate-on-scroll">

                    <span>Testemunhos</span>

                    <h2>
                        A confiança dos clientes é o melhor cartão de visita.
                    </h2>

                    <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem' }}>
                        *Testemunhos de clientes internacionais, traduzidos do inglês
                    </p>

                </div>

                <div className="testimonialGrid">

                    {testimonials.map((item) => (

                        <article
                            className="testimonialCard animate-on-scroll"
                            key={item.company}
                        >

                            <div className="stars">
                                ★★★★★
                            </div>

                            <p>
                                "{item.text}"
                            </p>

                            <div className="author">

                                <strong>{item.company}</strong>

                                <span>{item.name}</span>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Testimonials;