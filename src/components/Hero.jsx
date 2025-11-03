import PropTypes from "prop-types";

const Hero = ({ title, subtitle, primaryCta, secondaryCta, badge, imageSrc }) => (
  <section className="section section--hero">
    <div className="container hero__content">
      <div className="hero__copy">
        {badge && <span className="badge">{badge}</span>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="hero__actions">
          {primaryCta && (
            <a className="button button--primary" href={primaryCta.href}>
              {primaryCta.label}
            </a>
          )}
          {secondaryCta && (
            <a className="button button--ghost" href={secondaryCta.href}>
              {secondaryCta.label}
            </a>
          )}
        </div>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <img src={imageSrc} alt="" loading="lazy" />
      </div>
    </div>
  </section>
);

Hero.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  primaryCta: PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  }),
  secondaryCta: PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  }),
  badge: PropTypes.string,
  imageSrc: PropTypes.string.isRequired,
};

Hero.defaultProps = {
  primaryCta: undefined,
  secondaryCta: undefined,
  badge: undefined,
};

export default Hero;
