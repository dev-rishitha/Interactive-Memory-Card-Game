import PropTypes from "prop-types";
import Timer from "./Timer";
import Stats from "./Stats";
import DifficultySelector from "./DifficultySelector";

function Header(props) {
  const {
    score,
    moves,
    resetGame,
    difficulty,
    setDifficulty,
    isRunning,
    resetKey,
  } = props;

  return (
    <div className="game-header">
      <h1>🧠 Memory Card Game</h1>

      {/* STATS ROW */}
      <div className="stats">
        <Stats score={score} moves={moves} />

        {/* ✅ TIMER ADDED */}
        <Timer isRunning={isRunning} resetKey={resetKey} />
      </div>

      {/* DIFFICULTY */}
      <DifficultySelector
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />

      {/* RESET */}
      <button className="reset-btn" onClick={resetGame}>
        New Game
      </button>
    </div>
  );
}

/* ✅ PROP TYPES */
Header.propTypes = {
  score: PropTypes.number.isRequired,
  moves: PropTypes.number.isRequired,
  resetGame: PropTypes.func.isRequired,
  difficulty: PropTypes.string.isRequired,
  setDifficulty: PropTypes.func.isRequired,
  isRunning: PropTypes.bool.isRequired,
  resetKey: PropTypes.number.isRequired,
};

export default Header;
