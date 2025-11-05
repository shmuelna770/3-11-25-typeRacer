type inputFildProps = {
  value: string;
  onChange: (newValue: string) => void;
};

export default function InputFild({ value, onChange }: inputFildProps) {
  return (
    <div>
      <input
        type="text"
        value={value}
        placeholder="type here"
        className="inputFild"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
