import { useState } from "react";
import { FiMail, FiPhone, FiGlobe, FiSend } from "react-icons/fi";

const Contact = () => {
    const [formData, setFormData] = useState({
        nome: "",
        empresa: "",
        email: "",
        telefone: "",
        mensagem: ""
    });
    const [status, setStatus] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus("");

        try {
            const response = await fetch("https://formspree.io/f/mzdlywne", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus("success");
                setFormData({
                    nome: "",
                    empresa: "",
                    email: "",
                    telefone: "",
                    mensagem: ""
                });
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            className="contact"
            id="contacto"
        >
            <div className="container">

                <div className="contactGrid">

                    <div className="contactInfo">

                        <span className="sectionEyebrow">
                            Contacto
                        </span>

                        <h2>
                            Vamos conversar sobre o seu projeto.
                        </h2>

                        <p>
                            Preencha o formulário ou entre em contacto diretamente.
                            Teremos todo o gosto em analisar o seu negócio e apresentar
                            uma solução adequada às suas necessidades.
                        </p>

                        <div className="contactItems">

                            <div className="contactItem">

                                <FiPhone />

                                <div>

                                    <small>Telefone</small>

                                    <a href="tel:+351913593662">
                                        +351 91 359 3662
                                    </a>

                                </div>

                            </div>

                            <div className="contactItem">

                                <FiMail />

                                <div>

                                    <small>Email</small>

                                    <a href="mailto:maria.lima.hub@gmail.com">
                                        maria.lima.hub@gmail.com
                                    </a>

                                </div>

                            </div>

                            <div className="contactItem">

                                <FiGlobe />

                                <div>

                                    <small>Website</small>

                                    <a
                                        href="https://mariaclima.com"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        mariaclima.com
                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                    <form className="contactForm" onSubmit={handleSubmit}>

                        <div className="formGroup">

                            <label>Nome</label>

                            <input
                                type="text"
                                name="nome"
                                value={formData.nome}
                                onChange={handleChange}
                                placeholder="O seu nome"
                                required
                            />

                        </div>

                        <div className="formGroup">

                            <label>Empresa</label>

                            <input
                                type="text"
                                name="empresa"
                                value={formData.empresa}
                                onChange={handleChange}
                                placeholder="Nome da empresa"
                                required
                            />

                        </div>

                        <div className="formGroup">

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="email@empresa.pt"
                                required
                            />

                        </div>

                        <div className="formGroup">

                            <label>Telefone</label>

                            <input
                                type="tel"
                                name="telefone"
                                value={formData.telefone}
                                onChange={handleChange}
                                placeholder="+351 91 234 5678 (opcional)"
                                pattern="(\+351\s?)?[29]\d[\s\d]{7,11}"
                                title="Por favor, insira um número de telefone português válido (ex: +351 912345678, 912345678, ou 91 259 4663)"
                            />

                        </div>

                        <div className="formGroup full">

                            <label>
                                Conte-me um pouco sobre o seu negócio
                            </label>

                            <textarea
                                name="mensagem"
                                value={formData.mensagem}
                                onChange={handleChange}
                                rows="6"
                                placeholder="Descreva brevemente o seu projeto..."
                            />

                        </div>

                        <button
                            type="submit"
                            className="submitButton"
                            disabled={isSubmitting}
                        >
                            <FiSend />

                            {isSubmitting ? "A enviar..." : "Solicitar análise gratuita"}

                        </button>

                        {status === "success" && (
                            <div className="formMessage formMessage--success">
                                ✓ Obrigada! Recebemos o seu pedido e entraremos em contacto em breve.
                            </div>
                        )}

                        {status === "error" && (
                            <div className="formMessage formMessage--error">
                                ✗ Ocorreu um erro. Por favor, tente novamente ou contacte-nos diretamente.
                            </div>
                        )}

                    </form>

                </div>

            </div>

        </section>
    );
};

export default Contact;