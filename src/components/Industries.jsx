import PropTypes from "prop-types";

const Industries = ({ id, items }) => (
  <section id={id} className="section">
    <div className="container">
      <header className="section__header">
        <span className="eyebrow">Sectores</span>
        <h2>Experiencia transversal en múltiples industrias</h2>
        <p>Adaptamos el discurso de valor y los funnels a las necesidades de cada mercado.</p>
      </header>
      <ul className="chip-list" aria-label="Industrias atendidas">
        {items.map((industry) => (
          <li key={industry.id} className="chip">
            <span className="chip__title">{industry.title}</span>
            <span className="chip__subtitle">{industry.description}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

Industries.propTypes = {
  id: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
    })
  ).isRequired,
};

Industries.defaultProps = {
  id: undefined,
};

export default Industries;
