import { useEffect, useState } from "react";
import AuthLayout from "./components/AuthLayout";
import { SELECTED_PROGRAM_KEY, TOKEN_KEY } from "./config/api";
import CoachInfoPage from "./pages/CoachInfoPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MePage from "./pages/MePage";
import ProgramPage from "./pages/ProgramPage";
import RegisterPage from "./pages/RegisterPage";
import { getCurrentUser } from "./services/authService";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [page, setPage] = useState(() => (localStorage.getItem(TOKEN_KEY) ? "home" : "login"));
  const [programId, setProgramId] = useState(() => localStorage.getItem(SELECTED_PROGRAM_KEY) || "lite");
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setCheckingSession(false);
      return;
    }

    let cancelled = false;

    setCheckingSession(true);

    getCurrentUser(token)
      .then((data) => {
        if (!cancelled) {
          setUser(data.user);
        }
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setUser(null);
          setPage("login");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCheckingSession(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleAuthSuccess = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
    setPage("home");
  };

  const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  const logout = () => {
    clearSession();
    setPage("login");
  };

  const openProgram = (nextProgramId) => {
    localStorage.setItem(SELECTED_PROGRAM_KEY, nextProgramId);
    setProgramId(nextProgramId);
    setPage("program");
  };

  const protectedPage = (children) => {
    if (!token) {
      return <LoginPage onAuthSuccess={handleAuthSuccess} />;
    }

    if (checkingSession) {
      return <section className="status-card">Checking your session before opening this page...</section>;
    }

    return children;
  };

  const pages = {
    home: protectedPage(<HomePage user={user} onOpenProgram={openProgram} />),
    program: protectedPage(<ProgramPage programId={programId} onBack={() => setPage("home")} />),
    coachInfo: protectedPage(<CoachInfoPage />),
    login: <LoginPage onAuthSuccess={handleAuthSuccess} />,
    register: <RegisterPage onAuthSuccess={handleAuthSuccess} />,
    me: (
      <MePage
        token={token}
        user={user}
        onSessionExpired={clearSession}
        onUserLoaded={setUser}
        onLogout={logout}
        programId={programId}
        onOpenProgram={openProgram}
      />
    ),
  };

  return (
    <AuthLayout activePage={page} isAuthenticated={Boolean(token)} onNavigate={setPage}>
      {pages[page]}
    </AuthLayout>
  );
}
