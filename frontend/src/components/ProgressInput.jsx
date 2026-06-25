export default function ProgressInput({ label, value, max, onChange }) {
  const updateValue = (event) => {
    const nextValue = Number(event.target.value);
    const safeValue = Number.isFinite(nextValue) ? Math.min(Math.max(nextValue, 0), max) : 0;
    onChange(safeValue);
  };

  return (
    <label className="progress-input">
      {label}
      <input type="number" min="0" max={max} value={value} onChange={updateValue} />
    </label>
  );
}
