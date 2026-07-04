const Footer = () => {
    return (
        <footer className="footer-lojas">
            <div className="container footer__container">

                <div className="footer__brand">
                    <h3>Maria Clara Lima</h3>
                    <p>Websites profissionais para pequenas empresas.</p>
                </div>

                <div className="footer__links">
                    <a href="tel:+351913593662">
                        Telefone: +351 91 359 3662
                    </a>
                    <a href="mailto:maria.lima.hub@gmail.com">
                        Email: maria.lima.hub@gmail.com
                    </a>
                </div>

                <div className="footer__right">
                    <p className="footer__copyright">
                        © {new Date().getFullYear()} Maria Clara Lima. Todos os direitos reservados.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;