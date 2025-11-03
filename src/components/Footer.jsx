import PropTypes from "prop-types";

const Footer = ({ companyName, address, phone, email, socialLinks, legalLinks }) => (
  <footer className="site-footer">
    <div className="container site-footer__grid">
      <div>
        <img src="/assets/logos/logo.svg" alt={companyName} className="logo" />
        <p>{address}</p>
        <p>
          <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
          {" · "}
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
      <div>
        <h3>Síguenos</h3>
        <ul className="link-list">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Legal</h3>
        <ul className="link-list">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="site-footer__copy">
      <small>© {new Date().getFullYear()} {companyName}. Todos los derechos reservados.</small>
    </div>
  </footer>
);

Footer.propTypes = {
  companyName: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
  legalLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Footer;
