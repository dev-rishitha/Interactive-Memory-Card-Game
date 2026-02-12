import PropTypes from "prop-types";

function Card({ card, onClick }) {
  const handleClick = () => {
    if (!card.flipped && !card.matched) {
      onClick(card);
    }
  };

  return (
    <div
      className={`card ${card.flipped ? "flipped" : ""} ${
        card.matched ? "matched" : ""
      }`}
      onClick={handleClick}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.emoji}</div>
    </div>
  );
}

Card.propTypes = {
  card: PropTypes.object.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default Card;
