import TextDisplay from "./TextDisplay";
import InputFild from "./InputFild";
import Title from "./Title";
import { useEffect, useState } from "react";
import Stopwatch from "./Stopwatch";

export default function index() {
  const targetText = "typing fast is fun";
  const words = targetText.split(" ")

  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [text, setText] = useState("");
  const [runing, setRuning] = useState(false);
  const [stop, setStop] = useState(false);
  const [finish, setFinish] = useState(false);
  const [finalTime, setFinalTime] = useState(0);
  const [wps, setWps] = useState(0);
  const [error, setError] = useState("")
 
  useEffect(() => {
    if (text.length === 1) setRuning(true);
    if (text === targetText) {
      setStop(true);
      setFinish(true);
    }
  }, [text]);

  const handleInputChange = (value:string) =>{
    if(value.endsWith(" ")){
      const typedWord = value.trim()
      const currentWord = words[currentWordIndex]

      if(typedWord === currentWord) {
        const nextIndex = currentWordIndex + 1;
        setCurrentWordIndex(nextIndex)
        setText("")
        setError("")

        if(nextIndex === words.length){
          setStop(true)
          setFinish(true)
        }
      }else{
        setError("word is not correct, please try again")
      }
    }else{
      setText(value)
    }
  }


  const handleRestartAll = () => {
    setText("");
    setRuning(false);
    setStop(false);
    setFinish(false);
  };
  const handleStop = (timeMs: number) => {
    setFinalTime(timeMs);
    const timeInSecond = timeMs / 1000;
    const wordCount = targetText.split(" ").length;
    const calculatedWps = (wordCount / timeInSecond) * 60;
    setWps(calculatedWps);
  };
  return (
    <div>
      <Title />
      <TextDisplay targetText={targetText} typedText={text} />
      <InputFild value={text} onChange={handleInputChange} />
      <Stopwatch
        runing={runing}
        stop={stop}
        onRestart={handleRestartAll}
        onStop={handleStop}
      />
      {error && <p>{error}</p> }
      {finish && (
        <div>
          {" "}
          <p>well done!</p>
          <p>time:{(finalTime / 1000).toFixed(1)} seconds</p>
          <p>speed:{wps.toFixed(1)} words per minute</p>
        </div>
      )}
    </div>
  );
}
