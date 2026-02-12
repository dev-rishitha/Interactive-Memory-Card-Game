/* eslint-disable react/prop-types */

function WinModal({ moves, onRestart }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#020617",
          padding: "30px",
          borderRadius: "16px",
          textAlign: "center",
        }}
      >
        <h2>🎉 You Won!</h2>
        {/* <p>Difficulty: <strong>{difficulty.toUpperCase()}</strong></p> */}
        <p>Moves: <strong>{moves}</strong></p>
        {/* <p>Time: <strong>{time}s</strong></p> */}
        <button className="reset-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default WinModal;
