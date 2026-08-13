import './App.css'
import heroImage from './assets/hero-studio-bella.png'

function App() {
  return (
    <>
      <header>
        <div className="logo">Studio Bella</div>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
        <a href="#contato" className="header-button">Agendar horário</a>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-content">
            <span className="hero-subtitle">STUDIO BELLA</span>
            <h1>Realce a sua<br />beleza.</h1>
            <p>Cuidados, beleza e bem-estar em um só lugar. Profissionais especializados para realçar o que você tem de melhor.</p>
            <a href="#contato" className="primary-button">Agendar pelo WhatsApp</a>
          </div>
          <div className="hero-image">
            <img src={heroImage} alt="Ambiente de beleza do Studio Bella" />
          </div>
        </section>

        <section id="servicos" className="services">
          <div className="section-heading">
            <span>O QUE OFERECEMOS</span>
            <h2>Nossos serviços</h2>
            <p>Tudo o que você precisa para cuidar da sua beleza em um só lugar.</p>
          </div>
          <div className="services-grid">
            <article className="service-card"><div className="service-icon">✂</div><h3>Corte</h3><p>Um visual pensado para valorizar sua beleza e personalidade.</p></article>
            <article className="service-card"><div className="service-icon">✦</div><h3>Coloração</h3><p>Transforme seu visual com técnicas e produtos de qualidade.</p></article>
            <article className="service-card"><div className="service-icon">♡</div><h3>Tratamentos</h3><p>Cuidados especiais para manter seus cabelos saudáveis e bonitos.</p></article>
            <article className="service-card"><div className="service-icon">◌</div><h3>Hidratação</h3><p>Recupere o brilho, a maciez e a vitalidade dos seus cabelos.</p></article>
          </div>
        </section>

        <section id="sobre" className="about">
          <div className="about-content">
            <span className="section-label">SOBRE NÓS</span>
            <h2>Beleza que começa<br />pelo cuidado.</h2>
            <p>O Studio Bella nasceu para criar um espaço onde cada mulher pudesse se sentir especial.</p>
            <p>Unimos profissionais especializados, produtos de qualidade e um atendimento personalizado para proporcionar uma experiência única.</p>
            <a href="#contato" className="text-button">Conheça o Studio Bella →</a>
          </div>
          <div className="about-decoration"><span>BELLA</span></div>
        </section>

        <section className="differentials">
          <div className="section-heading">
            <span>POR QUE ESCOLHER A GENTE</span>
            <h2>Seu momento de cuidado.</h2>
          </div>
          <div className="differentials-grid">
            <div><strong>01</strong><h3>Atendimento personalizado</h3><p>Cada cliente recebe atenção especial para encontrar o melhor resultado.</p></div>
            <div><strong>02</strong><h3>Profissionais especializados</h3><p>Uma equipe preparada para cuidar do seu visual.</p></div>
            <div><strong>03</strong><h3>Produtos de qualidade</h3><p>Trabalhamos com produtos selecionados para cuidar dos seus cabelos.</p></div>
            <div><strong>04</strong><h3>Ambiente acolhedor</h3><p>Um espaço pensado para você relaxar e aproveitar seu momento.</p></div>
          </div>
        </section>

        <section className="testimonials">
          <div className="section-heading">
            <span>DEPOIMENTOS</span>
            <h2>O que nossas clientes dizem</h2>
          </div>
          <div className="testimonials-grid">
            <article><p>"Amei o atendimento e saí de lá me sentindo maravilhosa!"</p><strong>Mariana</strong></article>
            <article><p>"O resultado ficou exatamente como eu queria. Voltarei com certeza!"</p><strong>Camila</strong></article>
            <article><p>"Ambiente lindo, atendimento incrível e profissionais maravilhosos."</p><strong>Juliana</strong></article>
          </div>
        </section>

        <section id="contato" className="contact">
          <span>SEU MOMENTO COMEÇA AQUI</span>
          <h2>Pronta para transformar<br />seu visual?</h2>
          <p>Entre em contato e agende seu horário.</p>
          <a href="https://wa.me/5551999999999" className="contact-button" target="_blank" rel="noreferrer">Agendar meu horário</a>
        </section>
      </main>

      <footer>
        <div><strong>Studio Bella</strong><p>Beleza, cuidado e autoestima.</p></div>
        <p>Studio Bella © 2026</p>
      </footer>
    </>
  )
}

export default App
