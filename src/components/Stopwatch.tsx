import { useEffect, useState } from "react";

type stopWatchProps = {
  runing: boolean;
  stop: boolean;
  onRestart: () => void;
  onStop: (timeMs: number) => void;
};
export default function Stopwatch({
  runing,
  stop,
  onRestart,
  onStop,
}: stopWatchProps) {
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const seconds = (time / 1000).toFixed(1);

  useEffect(() => {
    let interval: number | undefined;
    if (runing && !stop && !paused) {
      interval = setInterval(() => setTime((t) => t + 100), 100);
    }

    if (stop) {
      clearInterval(interval);
      onStop(time);
    }
    return () => clearInterval(interval);
  }, [runing, stop, paused]);

  const handlePause = () => {
    setPaused((prev) => !prev);
  };

  const handleRestart = () => {
    setTime(0);
    setPaused(false);
    onRestart();
  };
  return (
    <div className="stopwatch">
      <p>time: {seconds} seconds </p>
      <div className="buttons">
        <button onClick={handlePause}>{paused ? "Resume" : "Pause"}</button>
        <button onClick={handleRestart}>restart</button>
      </div>
    </div>
  );
}
