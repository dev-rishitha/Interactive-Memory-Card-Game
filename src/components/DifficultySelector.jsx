import PropTypes from "prop-types";

const levels = [
  { id: "easy", label: "Easy", subtitle: "4 × 4" },
  { id: "medium", label: "Medium", subtitle: "5 × 4" },
  { id: "hard", label: "Hard", subtitle: "6 × 6" },
];

function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <div className="difficulty-wrapper">
      {levels.map((level) => (
        <button
          key={level.id}
          className={`difficulty-btn ${
            difficulty === level.id ? "active" : ""
          }`}
          onClick={() => setDifficulty(level.id)}
        >
          <span className="difficulty-title">{level.label}</span>
          <span className="difficulty-sub">{level.subtitle}</span>
        </button>
      ))}
    </div>
  );
}

/* ✅ PropTypes */
DifficultySelector.propTypes = {
  difficulty: PropTypes.string.isRequired,
  setDifficulty: PropTypes.func.isRequired,
};

export default DifficultySelector;
