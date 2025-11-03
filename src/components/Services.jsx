import PropTypes from "prop-types";

const Services = ({ id, items }) => (
  <section id={id} className="section section--muted">
    <div className="container">
      <header className="section__header">
        <span className="eyebrow">Servicios</span>
        <h2>Todo lo necesario para lanzar tu landing</h2>
        <p>Paquetes modulares que cumplen los requisitos del Kit Digital.</p>
      </header>
      <div className="grid grid--cards">
        {items.map((service) => (
          <article key={service.id} className="card card--service">
            <div className={`card__icon icon icon--${service.icon}`} aria-hidden="true" />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

Services.propTypes = {
  id: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      icon: PropTypes.string,
    })
  ).isRequired,
};

Services.defaultProps = {
  id: undefined,
};

export default Services;
