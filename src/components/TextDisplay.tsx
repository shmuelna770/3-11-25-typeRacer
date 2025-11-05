type TextDisplayProps = {
  targetText:string;
  typedText:string;
}

export default function TextDisplay({targetText,typedText}:TextDisplayProps) {
  return (
    <div>
      <p>target text: {targetText}</p>
      <p>typed text: {typedText}</p>
    </div>
  )
}
