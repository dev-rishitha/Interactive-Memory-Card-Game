import { useEffect, useState } from "react";
import Header from "./components/Header";
import CardGrid from "./components/CardGrid";
import WinModal from "./components/WinModal";
import { shuffleCards } from "./utils/shuffleCards";

const EMOJIS = [
  "🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🥝", "🍍",
  "🥑", "🍑", "🍋", "🍊", "🍐", "🥥", "🍈", "🍏",
  "🍅", "🌶️",
];

const GRID_CONFIG = {
  easy: { rows: 4, cols: 4 },   // 16 cards
  medium: { rows: 4, cols: 5 }, // 20 cards
  hard: { rows: 6, cols: 6 },   // 36 cards
};

function App() {
  const [difficulty, setDifficulty] = useState("easy");
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);

  const [gameStarted, setGameStarted] = useState(false);
  const [gameKey, setGameKey] = useState(0); // ✅ FIX 1

  /* ---------------- RESET GAME ---------------- */
  const resetGame = () => {
    const { rows, cols } = GRID_CONFIG[difficulty];
    const totalCards = rows * cols;
    const totalPairs = totalCards / 2;

    const selectedEmojis = EMOJIS.slice(0, totalPairs);

    const newCards = shuffleCards(
      [...selectedEmojis, ...selectedEmojis].map((emoji) => ({
        id: crypto.randomUUID(),
        emoji,
        flipped: false,
        matched: false,
      }))
    );

    setCards(newCards);
    setSelected([]);
    setMoves(0);
    setScore(0);

    setGameStarted(false);
    setGameKey((k) => k + 1); // reset timer
  };

  /* Reset when difficulty changes */
  useEffect(() => {
    resetGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [difficulty]);

  /* ---------------- CARD CLICK ---------------- */
  const handleCardClick = (card) => {
    // ✅ FIX 2 (logical OR)
    if (selected.length === 2 || card.flipped || card.matched) return;

    // Start timer on first move
    if (!gameStarted) {
      setGameStarted(true);
    }

    setCards((prev) =>
      prev.map((c) =>
        c.id === card.id ? { ...c, flipped: true } : c
      )
    );

    setSelected((prev) => [...prev, card]);
  };

  /* ---------------- MATCH LOGIC ---------------- */
  useEffect(() => {
    if (selected.length === 2) {
      setMoves((m) => m + 1);

      if (selected[0].emoji === selected[1].emoji) {
        setCards((prev) =>
          prev.map((c) =>
            c.emoji === selected[0].emoji
              ? { ...c, matched: true }
              : c
          )
        );
        setScore((s) => s + 1);
        setSelected([]);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.matched ? c : { ...c, flipped: false }
            )
          );
          setSelected([]);
        }, 800);
      }
    }
  }, [selected]);

  /* ---------------- WIN STATE ---------------- */
  const hasWon = cards.length > 0 && cards.every((c) => c.matched);

  useEffect(() => {
    if (hasWon) {
      setGameStarted(false); // stop timer
    }
  }, [hasWon]);

  /* ---------------- RENDER ---------------- */
  return (
    <div className={`app ${difficulty}`}>
      <div className="game-container layout">
        <Header
          score={score}
          moves={moves}
          resetGame={resetGame}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          isRunning={gameStarted}
          resetKey={gameKey}
        />

        <CardGrid
          cards={cards}
          onCardClick={handleCardClick}
          difficulty={difficulty}
        />
      </div>

      {hasWon && <WinModal moves={moves} onRestart={resetGame} />}
    </div>
  );
}

export default App;
