import TextDisplay from "./TextDisplay";
import InputFild from "./InputFild";
import Title from "./Title";
import { useEffect, useState } from "react";
import Stopwatch from "./Stopwatch";

export default function index() {
  const targetText = "typing fast is fun";
  const [text, setText] = useState("");
  const [runing, setRuning] = useState(false);
  const [stop, setStop] = useState(false);

  useEffect(() => {
    if (text.length === 1) setRuning(true);
    if (text === targetText) setStop(true);
  }, [text]);

  const handleRestartAll = () => {
    setText("");
    setRuning(false);
    setStop(false);
  };
  return (
    <div>
      <Title />
      <TextDisplay targetText={targetText} typedText={text} />
      <InputFild value={text} onChange={setText} />
      <Stopwatch runing={runing} stop={stop} onRestsrt={handleRestartAll} />
    </div>
  );
}
