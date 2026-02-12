import PropTypes from "prop-types";
import Card from "./Card";

const GRID_CONFIG = {
  easy: 4,
  medium: 5,
  hard: 6,
};

function CardGrid({ cards, onCardClick, difficulty }) {
  return (
    <section className="card-grid-wrapper">
      <div className="cards-grid"
      style={{
          gridTemplateColumns: `repeat(${GRID_CONFIG[difficulty]}, 1fr)`,
        }}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={onCardClick}
          />
        ))}
      </div>
    </section>
  );
}

/* ✅ PropTypes (Option 1) */
CardGrid.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.any.isRequired,
      emoji: PropTypes.string.isRequired,
      flipped: PropTypes.bool.isRequired,
      matched: PropTypes.bool.isRequired,
    })
  ).isRequired,
  onCardClick: PropTypes.func.isRequired,
  difficulty: PropTypes.string.isRequired,
};

export default CardGrid;
