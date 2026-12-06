export default function PlanFormInput({ id, label, type = "text", value, onChange, error }) {
  const errorId = `${id}-error`;
  
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p id={errorId} className="error">{error}</p>}
    </>
  );
}