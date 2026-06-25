import { getLifestyleProgram } from "../data/lifestylePrograms";

export default function ProgramPage({ programId, onBack }) {
  const program = getLifestyleProgram(programId);

  return (
    <section className={`program-page ${program.tone}`}>
      <button className="back-button" type="button" onClick={onBack}>
        Back to Home
      </button>

      <div className="program-hero">
        <p className="eyebrow">{program.name} Lifestyle Program</p>
        <h2>{program.overview}</h2>
        <p>{program.description}</p>
      </div>

      <div className="program-summary-grid">
        {program.goals.map((goal) => (
          <article className="summary-chip" key={goal}>
            {goal}
          </article>
        ))}
      </div>

      <div className="program-section-grid">
        <article className="program-card large">
          <p className="program-label">Diet Program</p>
          <div className="nutrition-facts">
            <p>{program.diet.calories}</p>
            <p>{program.diet.protein}</p>
            <p>{program.diet.hydration}</p>
          </div>
          <ul>
            {program.diet.meals.map((meal) => (
              <li key={meal}>{meal}</li>
            ))}
          </ul>
        </article>

        <article className="program-card large">
          <p className="program-label">Workout Routine</p>
          <div className="workout-days">
            {program.workout.map((session) => (
              <section className="workout-day" key={`${session.day}-${session.title}`}>
                <span>{session.day}</span>
                <h3>{session.title}</h3>
                <p>{session.work}</p>
              </section>
            ))}
          </div>
        </article>
      </div>

      <article className="program-card coaching-notes">
        <p className="program-label">Realistic Coaching Notes</p>
        <ul>
          {program.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
