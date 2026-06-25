export default function AuthLayout({ activePage, isAuthenticated, onNavigate, children }) {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <div className="hero-showcase">
          <div className="hero-copy">
            <p className="eyebrow">Life Style Studio</p>
            <h1>Train with purpose. Eat with structure.</h1>
            <p>
              Choose your level, follow a realistic plan, and keep your progress visible every week.
            </p>
          </div>

          <div className="hero-levels" aria-label="Available lifestyle levels">
            <strong>Lite</strong>
            <span>Hard</span>
            <strong>Premium</strong>
          </div>
        </div>

        <div className="panel">
          <nav className="tabs" aria-label="Endpoint pages">
            {isAuthenticated && (
              <button className={["home", "program"].includes(activePage) ? "active" : ""} onClick={() => onNavigate("home")}>
                Home
              </button>
            )}
            {!isAuthenticated && (
              <>
                <button className={activePage === "login" ? "active" : ""} onClick={() => onNavigate("login")}>
                  Login
                </button>
                <button className={activePage === "register" ? "active" : ""} onClick={() => onNavigate("register")}>
                  Register
                </button>
              </>
            )}
            {isAuthenticated && (
              <button className={activePage === "me" ? "active" : ""} onClick={() => onNavigate("me")}>
                Me
              </button>
            )}
            {isAuthenticated && (
              <button className={activePage === "coachInfo" ? "active" : ""} onClick={() => onNavigate("coachInfo")}>
                CoachInfo
              </button>
            )}
          </nav>
          {children}
        </div>
      </section>
    </main>
  );
}
