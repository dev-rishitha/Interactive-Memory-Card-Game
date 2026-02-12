import { useEffect, useState } from "react";
import PropTypes from "prop-types";


function Timer({ isRunning, resetKey }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    setSeconds(0);
  }, [resetKey]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="stat-item">
      <span className="stat-label">TIME</span>
      <span className="stat-value">{seconds}s</span>
    </div>
  );
}

Timer.propTypes = {
  isRunning: PropTypes.bool.isRequired,
  resetKey: PropTypes.number.isRequired,
};

export default Timer;
