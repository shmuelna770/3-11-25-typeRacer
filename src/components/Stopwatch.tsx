import { useEffect, useState } from "react";

type stopWatchProps = {
  runing: boolean;
  stop: boolean;
  onRestsrt: () => void;
};
export default function Stopwatch({ runing, stop, onRestsrt }: stopWatchProps) {
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let interval: number | undefined;
    if (runing && !stop && !paused) {
      interval = setInterval(() => setTime((t) => t + 1), 1000);
    }

    return () => clearInterval(interval);
  }, [runing, stop, paused]);

  const handlePause = () => {
    setPaused((prev) => !prev);
  };

  const handleRestart = () => {
    setTime(0);
    setPaused(false);
    onRestsrt();
  };
  return (
    <div>
      <p>time: {time} seconds </p>
      <button onClick={handlePause}>{paused ? "Resume" : "Pause"}</button>
      <button onClick={handleRestart}>restart</button>
    </div>
  );
}
