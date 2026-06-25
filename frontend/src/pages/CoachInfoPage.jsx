const coachProfile = {
  name: "Marcus Rivera",
  role: "Strength and lifestyle coach",
  experience: "9 years coaching busy professionals and beginner athletes",
  location: "Austin, Texas",
  email: "coach.marcus@lifestyle.test",
  phone: "+1 (555) 018-4421",
  specialties: ["Strength fundamentals", "Fat-loss nutrition", "Habit systems", "Recovery planning"],
  stats: [
    { label: "Clients guided", value: "420+" },
    { label: "Avg. plan adherence", value: "84%" },
    { label: "Weekly check-ins", value: "3" },
  ],
  bio:
    "Marcus builds realistic programs around training history, schedule, sleep, and food preferences. His coaching style is direct, structured, and focused on making progress repeatable instead of extreme.",
};

export default function CoachInfoPage() {
  return (
    <section className="coach-page">
      <div className="coach-hero-card">
        <div className="coach-avatar" aria-hidden="true">
          MR
        </div>

        <div>
          <p className="eyebrow">CoachInfo</p>
          <h2>{coachProfile.name}</h2>
          <p>{coachProfile.role}</p>
        </div>
      </div>

      <div className="coach-stats-grid">
        {coachProfile.stats.map((stat) => (
          <article key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>

      <article className="coach-card">
        <p className="program-label">Profile</p>
        <p>{coachProfile.bio}</p>
      </article>

      <div className="coach-info-grid">
        <article className="coach-card">
          <p className="program-label">Coach Data</p>
          <ul>
            <li>{coachProfile.experience}</li>
            <li>{coachProfile.location}</li>
            <li>{coachProfile.email}</li>
            <li>{coachProfile.phone}</li>
          </ul>
        </article>

        <article className="coach-card">
          <p className="program-label">Specialties</p>
          <ul>
            {coachProfile.specialties.map((specialty) => (
              <li key={specialty}>{specialty}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
