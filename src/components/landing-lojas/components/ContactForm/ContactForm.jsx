import { useState } from 'react'
import { FiPhone, FiMail, FiMessageCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const ContactForm = ({ source }) => {
  const [formData, setFormData] = useState({
    nome_negocio: '',
    nome_pessoa: '',
    email: '',
    telefone: '',
    tipo_negocio: '',
    mensagem: '',
    analise_gratuita: true,
  })
  
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus('')

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: source || 'direct',
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          nome_negocio: '',
          nome_pessoa: '',
          email: '',
          telefone: '',
          tipo_negocio: '',
          mensagem: '',
          analise_gratuita: true,
        })
        
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'form_submission', {
            source: source || 'direct',
            form_type: 'contact_lojas',
          })
        }
      } else {
        setStatus('error')
      }
    } catch (error) {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact-lojas" className="contact-lojas">
      <div className="container contact-lojas__container">
        <div className="contact-lojas__info">
          <h2>Vamos Falar?</h2>
          <p>
            Preencha o formulário ou entre em contacto diretamente. 
            Responderei o mais breve possível.
          </p>
          
          <div className="contact-lojas__methods">
            <a href="tel:+351913593662" className="contact-method">
              <FiPhone />
              <span>+351 91 359 3662</span>
            </a>
            
            <a 
              href="https://wa.me/+19175146981?text=Olá, gostaria de saber mais sobre websites para o meu negócio" 
              target="_blank" 
              rel="noopener noreferrer"
              className="contact-method contact-method--whatsapp"
            >
              <FaWhatsapp />
              <span>+1 917 514 6981</span>
            </a>
            
            <a href="mailto:maria.lima.hub@gmail.com" className="contact-method">
              <FiMail />
              <span>maria.lima.hub@gmail.com</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-lojas__form">
          <div className="form-group">
            <label htmlFor="nome_negocio">Nome do Negócio *</label>
            <input
              type="text"
              id="nome_negocio"
              name="nome_negocio"
              value={formData.nome_negocio}
              onChange={handleChange}
              required
              placeholder="Ex: Café Central"
            />
          </div>

          <div className="form-group">
            <label htmlFor="nome_pessoa">O Seu Nome *</label>
            <input
              type="text"
              id="nome_pessoa"
              name="nome_pessoa"
              value={formData.nome_pessoa}
              onChange={handleChange}
              required
              placeholder="Ex: João Silva"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="seuemail@exemplo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefone">Telefone *</label>
            <input
              type="tel"
              id="telefone"
              name="telefone"
              value={formData.telefone}
              onChange={handleChange}
              required
              placeholder="+351 912 345 678"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tipo_negocio">Tipo de Negócio *</label>
            <select
              id="tipo_negocio"
              name="tipo_negocio"
              value={formData.tipo_negocio}
              onChange={handleChange}
              required
            >
              <option value="">Selecione...</option>
              <option value="restaurante">Restaurante / Café</option>
              <option value="loja">Loja / Comércio</option>
              <option value="servicos">Serviços</option>
              <option value="saude">Saúde / Bem-estar</option>
              <option value="educacao">Educação</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          <div className="form-group form-group--full">
            <label htmlFor="mensagem">Mensagem (Opcional)</label>
            <textarea
              id="mensagem"
              name="mensagem"
              value={formData.mensagem}
              onChange={handleChange}
              rows="4"
              placeholder="Conte-me um pouco sobre o seu negócio e o que procura..."
            ></textarea>
          </div>

          <div className="form-group form-group--checkbox">
            <label>
              <input
                type="checkbox"
                name="analise_gratuita"
                checked={formData.analise_gratuita}
                onChange={handleChange}
              />
              <span>Quero receber a análise gratuita</span>
            </label>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'A enviar...' : 'Enviar Pedido'}
          </button>

          {status === 'success' && (
            <div className="form-message form-message--success">
              ✓ Obrigada! Recebemos o seu pedido e entraremos em contacto em breve.
            </div>
          )}

          {status === 'error' && (
            <div className="form-message form-message--error">
              ✗ Ocorreu um erro. Por favor, tente novamente ou contacte-nos diretamente.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default ContactForm
