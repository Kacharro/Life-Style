export default function LifestyleCard({ name, tone, pace, description, features, onSelect }) {
  return (
    <button
      type="button"
      className={`lifestyle-card ${tone}`}
      onClick={onSelect}
    >
      <div>
        <p className="lifestyle-kicker">{pace}</p>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>

      <ul>
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <span className="open-program">Open program</span>
    </button>
  );
}
