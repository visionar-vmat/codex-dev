import PropTypes from "prop-types";
import { useEffect } from "react";
import useScrollSpy from "../hooks/useScrollSpy.js";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#sectores", label: "Sectores" },
  { href: "#clientes", label: "Clientes" },
  { href: "#contacto", label: "Contacto", primary: true },
];

const Layout = ({ children }) => {
  useScrollSpy(NAV_LINKS.map((link) => link.href));

  useEffect(() => {
    document.body.classList.add("theme--light");
    return () => document.body.classList.remove("theme--light");
  }, []);

  return (
    <>
      <a className="skip-link" href="#inicio">
        Saltar al contenido principal
      </a>
      <header className="site-header" role="banner">
        <div className="container site-header__inner">
          <a href="#inicio" className="logo-link" aria-label="Volver al inicio">
            <img src="/assets/logos/logo.svg" alt="Nombre de la Empresa" className="logo" />
          </a>
          <nav aria-label="Navegación principal">
            <ul className="nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={link.primary ? "button button--primary" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="inicio" className="site-main">
        {children}
      </main>
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
