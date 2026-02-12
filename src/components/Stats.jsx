// /* eslint-disable react/prop-types */

import PropTypes from "prop-types";

function Stats({ score, moves }) {
  return (
    <div style={{ display: "flex", gap: "40px" }}>
      <div className="stat-item">
        <span className="stat-label">Score</span>
        <span className="stat-value">{score}</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">Moves</span>
        <span className="stat-value">{moves}</span>
      </div>
    </div>
  );
}

Stats.propTypes = {
  score: PropTypes.number.isRequired,
  moves: PropTypes.number.isRequired,
};

export default Stats;

