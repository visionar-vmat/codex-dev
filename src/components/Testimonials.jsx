import PropTypes from "prop-types";

const Testimonials = ({ id, items }) => (
  <section id={id} className="section section--muted">
    <div className="container">
      <header className="section__header">
        <span className="eyebrow">Testimonios</span>
        <h2>Clientes que ya monetizan su presencia digital</h2>
      </header>
      <div className="grid grid--testimonials">
        {items.map((testimonial) => (
          <figure key={testimonial.id} className="testimonial">
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <span className="testimonial__author">{testimonial.author}</span>
              <span className="testimonial__role">{testimonial.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

Testimonials.propTypes = {
  id: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      role: PropTypes.string,
      quote: PropTypes.string.isRequired,
    })
  ).isRequired,
};

Testimonials.defaultProps = {
  id: undefined,
};

export default Testimonials;
