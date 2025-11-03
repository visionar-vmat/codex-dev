import PropTypes from "prop-types";

const CTA = ({ id, title, description, primaryCta }) => (
  <section id={id} className="section section--cta">
    <div className="container cta">
      <div className="cta__copy">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {primaryCta && (
        <a className="button button--primary" href={primaryCta.href}>
          {primaryCta.label}
        </a>
      )}
    </div>
  </section>
);

CTA.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  primaryCta: PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  }),
};

CTA.defaultProps = {
  id: undefined,
  primaryCta: undefined,
};

export default CTA;
