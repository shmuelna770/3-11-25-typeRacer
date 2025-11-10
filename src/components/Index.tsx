import TextDisplay from "./TextDisplay";
import InputFild from "./InputFild";
import Title from "./Title";
import { useEffect, useState } from "react";
import Stopwatch from "./Stopwatch";
import { saveRecord, getRecords } from "../utils/storage";
import type { Record } from "../utils/storage";
import Highscore from "./Highscore";
import { calcWps } from "../utils/calcStats";

export default function index() {
  type GameState = "idle" | "running" | "finished"
  const targetText = "typing fast is fun";
  const words = targetText.split(" ");

  const [gameState , setGameState] = useState<GameState>("idle")
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [finalTime, setFinalTime] = useState(0);
  const [wps, setWps] = useState(0);
  const [error, setError] = useState("");
  const [records, setRecords] = useState<Record[]>([]);

  useEffect(() => {
    setRecords(getRecords());
  }, []);

  useEffect(() => {
    if (gameState === "idle" && text.length === 1) setGameState("running");
    if (text === targetText) setGameState("finished")
  }, [text]);

  const handleInputChange = (value: string) => {
    if (value.endsWith(" ")) {
      const typedWord = value.trim();
      const currentWord = words[currentWordIndex];

      if (typedWord === currentWord) {
        const nextIndex = currentWordIndex + 1;
        setCurrentWordIndex(nextIndex);
        setText("");
        setError("");

        if (nextIndex === words.length) {
          setGameState("finished")
        }
      } else {
        setError("word is not correct, please try again");
      }
    } else {
      setText(value);
    }
  };

  const handleRestartAll = () => {
    setText("");
    setGameState("idle")
    setCurrentWordIndex(0);
    setError("");
  };

  const handleStop = (timeMs: number) => {
    setFinalTime(timeMs);
    const { timeInSecond, wps: calculatedWps } = calcWps(targetText, timeMs);
    setWps(calculatedWps);

    const newRecord: Record = {
      time: timeInSecond,
      wps: calculatedWps,
      date: new Date().toLocaleString(),
    };
    setRecords(saveRecord(newRecord));
  };
  return (
    <div>
      <div>
      <Title />
      </div>
      <TextDisplay targetText={targetText} typedText={text} />
      <InputFild value={text} onChange={handleInputChange} />
      <Stopwatch
        runing={gameState === "running"}
        stop={gameState === "finished"}
        onRestart={handleRestartAll}
        onStop={handleStop}
      />
      {error && <p className="error">{error}</p>}
      <div className="gameMessage">
      {gameState === "finished" && (
        <div className="timeRecord">
          <p>well done!</p>
          <p>time:{(finalTime / 1000).toFixed(1)} seconds</p>
          <p>speed:{wps.toFixed(1)} words per minute</p>
        </div>
      )}
      </div>
      <Highscore records={records} />
    </div>
  );
}
