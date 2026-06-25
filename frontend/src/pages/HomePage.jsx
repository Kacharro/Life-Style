import LifestyleCard from "../components/LifestyleCard";
import { lifestylePrograms } from "../data/lifestylePrograms";

export default function HomePage({ user, onOpenProgram }) {
  return (
    <section className="home-page">
      <div className="home-heading">
        <p className="eyebrow">Authenticated Home</p>
        <h2>Choose your lifestyle level{user?.name ? `, ${user.name}` : ""}.</h2>
        <p>These cards are only available after login or registration.</p>
      </div>

      <div className="lifestyle-grid">
        {lifestylePrograms.map((plan) => (
          <LifestyleCard
            key={plan.id}
            {...plan}
            onSelect={() => onOpenProgram(plan.id)}
          />
        ))}
      </div>
    </section>
  );
}
