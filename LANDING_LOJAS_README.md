# Landing Page - Lojas

## ✅ Implementação Completa

A landing page para negócios locais foi criada com sucesso! Todos os componentes, estilos e funcionalidades estão implementados.

## 📍 Acesso

- **URL Local**: http://localhost:3000/lojas
- **URL Produção**: https://mariaclima.com/lojas
- **URL com Tracking**: https://mariaclima.com/lojas?src=brochura

## 🎨 Design

A página foi criada com design minimalista inspirado na brochura:

### Paleta de Cores
- **Primária**: Navy/azul escuro (#2c3e50) - headers, footer
- **Secundária**: Bege claro (#f8f6f3) - backgrounds alternados
- **Accent**: Terracota/coral suave (#d4a574) - CTAs e destaques
- **Texto**: #333333 (principal), #666666 (secundário), #ffffff (claro)

## 📋 Estrutura da Página

1. **Hero Section** - "O seu negócio merece um website que vende"
2. **Porque Precisa de Website** - 4 benefícios em cards
3. **Projetos Realizados** - Showcase de 4 websites
4. **Como Trabalho** - Timeline com 5 etapas
5. **Oferta Especial** - Análise gratuita destacada
6. **Sobre Maria** - Biografia focada em negócios
7. **Contacto** - Formulário + botões de ação rápida

## 🔧 Próximos Passos

### 1. Configurar Formspree (IMPORTANTE)

O formulário está pronto mas precisa do endpoint do Formspree:

1. Aceda a https://formspree.io/
2. Crie uma conta (gratuita)
3. Crie um novo formulário
4. Copie o Form ID
5. Edite o ficheiro: `src/sections/landing-lojas/components/ContactForm.jsx`
6. Na linha 26, substitua `YOUR_FORM_ID` pelo ID real:
   ```javascript
   const response = await fetch('https://formspree.io/f/SEU_FORM_ID_AQUI', {
   ```

### 2. Testar a Página

```bash
# O servidor já está a correr em http://localhost:3000
# Aceda a: http://localhost:3000/lojas
```

Teste:
- ✅ Responsividade (mobile, tablet, desktop)
- ✅ Scroll suave para o formulário
- ✅ Formulário de contacto
- ✅ Links para projetos
- ✅ Botões de contacto (telefone, WhatsApp, email)
- ✅ URL tracking: http://localhost:3000/lojas?src=brochura

### 3. Gerar QR Code

Após deploy, gere o QR code para a brochura:

**URL para QR Code**: `https://mariaclima.com/lojas?src=brochura`

Ferramentas gratuitas:
- https://www.qr-code-generator.com/
- https://www.qrcode-monkey.com/

### 4. Atualizar Brochura

Texto sugerido junto ao QR Code:

> **Digitalize o QR Code e receba uma análise gratuita ao seu negócio.**

ou

> **Veja exemplos reais de websites e receba uma análise gratuita sem compromisso.**

### 5. Deploy

A página será automaticamente incluída no próximo deploy do site:

```bash
npm run build
npm run deploy
```

### 6. Google Analytics

O tracking já está configurado! Quando um visitante acede via QR code, o Google Analytics regista:

- **Source**: brochura
- **Page**: /lojas
- **Events**: page_view, form_submission

Para ver os dados:
1. Aceda ao Google Analytics (já configurado no site)
2. Vá a: Relatórios > Aquisição > Tráfego
3. Filtre por: source = "brochura"

## 📁 Ficheiros Criados

```
app/lojas/
├── layout.jsx          # Metadata SEO
└── page.jsx            # Página principal

src/sections/landing-lojas/
├── LandingLojas.jsx    # Componente principal
├── landing-lojas.css   # Estilos completos
├── components/
│   ├── HeroSection.jsx
│   ├── WhyWebsite.jsx
│   ├── ProjectsShowcase.jsx
│   ├── HowIWork.jsx
│   ├── SpecialOffer.jsx
│   ├── AboutSection.jsx
│   └── ContactForm.jsx
├── data/
│   ├── why-website-data.js
│   ├── how-i-work-data.js
│   └── selected-projects.js
└── hooks/
    └── useURLParams.js
```

## 🎯 Funcionalidades Implementadas

- ✅ Next.js App Router (/lojas)
- ✅ Design minimalista inspirado na brochura
- ✅ Responsivo (mobile-first)
- ✅ URL parameter tracking (?src=brochura)
- ✅ Google Analytics integration
- ✅ Formspree ready (precisa configurar endpoint)
- ✅ Scroll suave para formulário
- ✅ Botões de contacto direto (telefone, WhatsApp, email)
- ✅ SEO otimizado
- ✅ Hover effects e transições suaves

## 📞 Informações de Contacto

Os seguintes dados estão no formulário:
- **Telefone**: +351 91 359 3662
- **WhatsApp**: +1 917 514 6981
- **Email**: maria.lima.hub@gmail.com

Se precisar alterar, edite: `src/sections/landing-lojas/components/ContactForm.jsx`

## 🎨 Personalização

### Alterar Cores

Edite as variáveis CSS em `landing-lojas.css`:

```css
.landing-lojas-page {
  --color-primary: #2c3e50;      /* Navy */
  --color-secondary: #f8f6f3;    /* Bege */
  --color-accent: #d4a574;       /* Terracota */
}
```

### Alterar Conteúdo

- **Textos**: Edite os componentes em `components/`
- **Projetos**: Edite `data/selected-projects.js`
- **Benefícios**: Edite `data/why-website-data.js`
- **Processo**: Edite `data/how-i-work-data.js`

## 📊 Métricas de Sucesso

Com o tracking implementado, poderá medir:

1. **Quantas pessoas digitalizaram o QR code** (page_views com source=brochura)
2. **Taxa de conversão** (form_submissions / page_views)
3. **Tempo na página**
4. **Scroll depth**
5. **Cliques em CTAs**

---

## ✨ Pronto para Usar!

A landing page está 100% funcional. Apenas configure o Formspree e faça deploy! 🚀

**Boa sorte com a campanha!** 🎉
