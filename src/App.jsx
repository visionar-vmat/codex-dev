import { Helmet } from "react-helmet";

const NAV_LINKS = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#valor", label: "Por qué Iberelco" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

const problemCards = [
  {
    title: "Humedad persistente",
    description: "Ambientes pesados, moho y sensación de frío constante que incomoda cada estancia.",
  },
  {
    title: "Temperaturas desequilibradas",
    description: "Zonas con calor o frío excesivo que rompen la armonía de tu hogar o negocio.",
  },
  {
    title: "Aire estancado",
    description: "Ambientes sin renovación que reducen el confort y la percepción de limpieza.",
  },
  {
    title: "Consumos elevados",
    description: "Equipos ineficientes que multiplican la factura energética sin ofrecer bienestar real.",
  },
];

const consequences = [
  "Menor calidad del descanso",
  "Productividad reducida",
  "Desgaste acelerado de materiales",
  "Facturas energéticas elevadas",
];

const solutions = [
  "Instalación de aire acondicionado de alta eficiencia",
  "Sistemas de ventilación y renovación del aire",
  "Deshumectación avanzada",
  "Mantenimiento premium y optimización energética",
  "Reparación experta multi-marca",
  "Soluciones residenciales y empresariales",
];

const values = [
  {
    title: "Técnicos certificados",
    description: "Especialistas en climatización de precisión, formados en marcas líderes.",
  },
  {
    title: "Instalaciones limpias",
    description: "Intervenciones discretas, sin polvo ni molestias, cuidando cada detalle del espacio.",
  },
  {
    title: "Eficiencia real",
    description: "Diseños que maximizan el ahorro energético con equipos premium y ajustes finos.",
  },
  {
    title: "Integración estética",
    description: "Sistemas que dialogan con la arquitectura: minimalistas, silenciosos y elegantes.",
  },
  {
    title: "Transparencia absoluta",
    description: "Presupuestos claros, planificación y seguimiento continuo sin sorpresas.",
  },
];

const processSteps = [
  {
    title: "Visita técnica y medición",
    description: "Analizamos el espacio, cargas térmicas y necesidades estéticas.",
  },
  {
    title: "Propuesta personalizada",
    description: "Diseño de climatización integral con equipos premium y acabados discretos.",
  },
  {
    title: "Instalación profesional",
    description: "Ejecución limpia, silenciosa y sin interrupciones para tu día a día.",
  },
  {
    title: "Mantenimiento continuo",
    description: "Ajustes, limpieza y soporte para conservar la eficiencia y el confort.",
  },
];

const brandLogos = ["HTW", "Baxi", "Inductair", "Hitecsa"];
const clientLogos = ["Cofarca", "Colegio Claret", "Clínica Dr. Camacho López"];

const testimonials = [
  {
    quote: "Instalación impecable, silenciosa y elegante.",
    author: "María G.",
    role: "Residencial — Las Palmas",
  },
  {
    quote: "Por fin un clima que acompaña mi ritmo de vida.",
    author: "Carlos R.",
    role: "Apartamento — Mesa y López",
  },
  {
    quote: "Equipos premium y un servicio de seguimiento ejemplar.",
    author: "Estudio Arq. Norte",
    role: "Proyecto corporativo",
  },
];

const App = () => (
  <>
    <Helmet>
      <title>Iberelco Canarias | Climatización premium en Las Palmas</title>
      <meta
        name="description"
        content="Climatización premium en Las Palmas: aire acondicionado, ventilación, deshumectación y mantenimiento de alta eficiencia para hogares y negocios."
      />
      <link rel="canonical" href="https://www.iberelcocanarias.com" />
    </Helmet>

    <div className="page">
      <header className="site-header">
        <div className="container header__inner">
          <div className="brand">
            <div className="brand__symbol" aria-hidden="true" />
            <span className="brand__name">Iberelco Canarias</span>
          </div>
          <nav aria-label="Navegación principal">
            <ul className="nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
            <a className="button button--primary" href="#contacto">
              Solicitar visita técnica
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero__bg" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <span className="eyebrow">Climatización premium · Las Palmas</span>
              <h1>Clima perfecto. Hogares perfectos.</h1>
              <p className="lead">
                Soluciones de climatización premium para hogares y negocios que buscan
                confort, elegancia y eficiencia en cada espacio.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#contacto">
                  Solicitar visita técnica
                </a>
                <a className="button button--ghost" href="#soluciones">
                  Explorar soluciones
                </a>
              </div>
              <div className="hero__meta">
                <div>
                  <strong>+25 años</strong>
                  <span>Ingeniería y climatización en Canarias</span>
                </div>
                <div>
                  <strong>Respuesta 24h</strong>
                  <span>Servicio y mantenimiento premium</span>
                </div>
              </div>
            </div>
            <div className="hero__visual" aria-hidden="true">
              <div className="hero__panel">
                <div className="panel__badge">Calidad certificada</div>
                <div className="panel__stat">
                  <strong>99,2%</strong>
                  <span>Satisfacción de clientes</span>
                </div>
                <div className="panel__divider" />
                <div className="panel__stat">
                  <strong>18% menos</strong>
                  <span>Consumo medio optimizado</span>
                </div>
                <div className="panel__wave" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--soft" id="problemas">
          <div className="container">
            <div className="section__header">
              <p className="eyebrow">Cuando el clima deja de acompañarte…</p>
              <h2>Espacios que pierden confort y elegancia</h2>
              <p>
                Detectamos los detalles que incomodan: humedad, temperaturas desiguales, aire
                sin renovación o consumos excesivos que afectan tu calidad de vida.
              </p>
            </div>
            <div className="grid grid--cards">
              {problemCards.map((card) => (
                <div key={card.title} className="card card--frosted">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="consecuencias">
          <div className="container consequences">
            <div>
              <p className="eyebrow">Y afecta más de lo que parece…</p>
              <h2>Confort, salud y eficiencia en riesgo</h2>
              <p>
                Un clima desajustado reduce la calidad de tu día a día y aumenta costos
                ocultos. Iberelco diseña soluciones precisas para mantener cada ambiente en
                equilibrio.
              </p>
            </div>
            <div className="pill-grid">
              {consequences.map((item) => (
                <div key={item} className="pill">
                  <span className="pill__dot" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft" id="soluciones">
          <div className="container">
            <div className="section__header">
              <p className="eyebrow">Iberelco Canarias: clima de precisión</p>
              <h2>Soluciones de alto nivel para cada espacio</h2>
              <p>
                Ingenieros y técnicos certificados diseñan, instalan y mantienen sistemas de
                climatización que respetan la arquitectura y optimizan el consumo.
              </p>
            </div>
            <div className="grid grid--services">
              {solutions.map((item) => (
                <div key={item} className="service-card">
                  <div className="service-card__icon" aria-hidden="true" />
                  <h3>{item}</h3>
                  <p>Implementación con equipos premium, integración estética y soporte continuo.</p>
                </div>
              ))}
            </div>
            <div className="cta-inline">
              <div>
                <h3>Planificar una visita</h3>
                <p>Coordinamos medición técnica y propuesta personalizada en menos de 48 horas.</p>
              </div>
              <a className="button button--primary" href="#contacto">
                Agenda tu cita
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="valor">
          <div className="container">
            <div className="section__header">
              <p className="eyebrow">Excelencia en cada detalle</p>
              <h2>Elegimos la precisión, cuidamos la estética</h2>
            </div>
            <div className="grid grid--values">
              {values.map((value) => (
                <div key={value.title} className="value-card">
                  <div className="value-card__icon" aria-hidden="true" />
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--gallery" id="servicios">
          <div className="container">
            <div className="section__header">
              <p className="eyebrow">Espacios que respiran lujo</p>
              <h2>Integración discreta en hogares y negocios</h2>
            </div>
            <div className="gallery">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="gallery__item">
                  <div className="gallery__overlay" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft" id="proceso">
          <div className="container">
            <div className="section__header">
              <p className="eyebrow">Un proceso pensado para ti</p>
              <h2>Precisión y calma en cada fase</h2>
            </div>
            <div className="timeline">
              {processSteps.map((step, index) => (
                <div key={step.title} className="timeline__step">
                  <div className="timeline__index">0{index + 1}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section brands" id="marcas">
          <div className="container brands__grid">
            <div>
              <p className="eyebrow">Soluciones con marcas líderes</p>
              <h2>Equipos premium, resultados silenciosos</h2>
            </div>
            <div className="logo-row">
              {brandLogos.map((brand) => (
                <div key={brand} className="logo-chip">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section brands" id="clientes">
          <div className="container brands__grid">
            <div>
              <p className="eyebrow">Clientes que valoran el confort y la excelencia</p>
              <h2>Confianza en proyectos residenciales y corporativos</h2>
            </div>
            <div className="logo-row">
              {clientLogos.map((client) => (
                <div key={client} className="logo-chip logo-chip--soft">
                  {client}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft" id="testimonios">
          <div className="container">
            <div className="section__header">
              <p className="eyebrow">Testimonios</p>
              <h2>Voces que avalan la precisión Iberelco</h2>
            </div>
            <div className="grid grid--testimonials">
              {testimonials.map((testimonial) => (
                <div key={testimonial.quote} className="testimonial-card">
                  <div className="testimonial-card__avatar" aria-hidden="true" />
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <div className="testimonial-card__meta">
                    <strong>{testimonial.author}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section final-cta" id="contacto">
          <div className="container final-cta__grid">
            <div>
              <p className="eyebrow">Asesoramiento premium</p>
              <h2>Tu hogar merece el mejor clima.</h2>
              <p>
                Coordina una visita técnica y descubre cómo optimizar tu espacio con equipos
                de alto nivel, instalación impecable y soporte constante.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="mailto:info@iberelcocanarias.com">
                  Solicitar asesoramiento
                </a>
                <a className="button button--ghost" href="tel:+34928000000">
                  Llamar ahora
                </a>
              </div>
            </div>
            <div className="final-cta__panel">
              <h3>Datos de contacto</h3>
              <ul>
                <li><span>Teléfono</span><strong>+34 928 000 000</strong></li>
                <li><span>Email</span><strong>info@iberelcocanarias.com</strong></li>
                <li><span>Ubicación</span><strong>Las Palmas de Gran Canaria</strong></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer__grid">
          <div>
            <div className="brand brand--footer">
              <div className="brand__symbol" aria-hidden="true" />
              <span className="brand__name">Iberelco Canarias</span>
            </div>
            <p className="footer__tagline">El clima lo decides tú.</p>
          </div>
          <div>
            <h4>Navegación</h4>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Servicios</h4>
            <ul className="footer__list">
              {solutions.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul className="footer__list">
              <li>+34 928 000 000</li>
              <li>info@iberelcocanarias.com</li>
              <li>Las Palmas de Gran Canaria</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">© {new Date().getFullYear()} Iberelco Canarias. Todos los derechos reservados.</div>
      </footer>
    </div>
  </>
);

export default App;
