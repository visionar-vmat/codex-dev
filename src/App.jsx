import { Helmet } from "react-helmet";
import Layout from "./components/Layout.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Industries from "./components/Industries.jsx";
import Testimonials from "./components/Testimonials.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import services from "./data/services.js";
import industries from "./data/industries.js";
import testimonials from "./data/testimonials.js";

const App = () => (
  <>
    <Helmet>
      <title>Nombre de la Empresa | Soluciones Digitales</title>
      <meta
        name="description"
        content="Implementamos landing pages compatibles con el Kit Digital en España."
      />
      <link rel="canonical" href="https://www.tu-dominio.com" />
    </Helmet>
    <Layout>
      <Hero
        title="Impulsa tu negocio con una landing page lista para Kit Digital"
        subtitle="Creamos experiencias digitales adaptadas a tu sector, optimizadas para marketing y SEO."
        primaryCta={{ label: "Solicita una demo", href: "#contacto" }}
        secondaryCta={{ label: "Descubre nuestros servicios", href: "#servicios" }}
        badge="Bonificable mediante Kit Digital"
        imageSrc="/assets/hero/hero-illustration.svg"
      />
      <Services id="servicios" items={services} />
      <Industries id="sectores" items={industries} />
      <Testimonials id="clientes" items={testimonials} />
      <CTA
        id="contacto"
        title="¿Listo para lanzar tu landing?"
        description="Te acompañamos desde la estrategia hasta la analítica."
        primaryCta={{ label: "Agenda una consulta", href: "mailto:hola@tu-dominio.com" }}
      />
      <Footer
        companyName="Nombre de la Empresa"
        address="Calle Ejemplo 123, Madrid, España"
        phone="+34 600 000 000"
        email="hola@tu-dominio.com"
        socialLinks={[
          { label: "LinkedIn", href: "https://linkedin.com/company/tuempresa" },
          { label: "Twitter", href: "https://twitter.com/tuempresa" },
        ]}
        legalLinks={[
          { label: "Aviso legal", href: "/legal/aviso-legal" },
          { label: "Política de privacidad", href: "/legal/privacidad" },
          { label: "Política de cookies", href: "/legal/cookies" },
        ]}
      />
    </Layout>
  </>
);

export default App;
