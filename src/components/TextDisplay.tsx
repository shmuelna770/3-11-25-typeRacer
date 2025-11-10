type TextDisplayProps = {
  targetText:string;
  typedText:string;
}

export default function TextDisplay({targetText,typedText}:TextDisplayProps) {
  return (
    <div className="textDisplay">
      <p id="target">target text: {targetText}</p>
      <p id="typed">typed text: {typedText}</p>
    </div>
  )
}
