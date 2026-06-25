import { useEffect, useState } from "react";
import Message from "../components/Message";
import ProgressInput from "../components/ProgressInput";
import { getLifestyleProgram } from "../data/lifestylePrograms";
import {
  calculateProgressPercent,
  getDefaultProgress,
  getSavedProgress,
  resetProgramProgress,
  saveProgramProgress,
} from "../services/progressService";
import { getCurrentUser } from "../services/authService";

function ProgressMetric({ title, metric, onChange }) {
  const value = Math.round((metric.completed / metric.target) * 100);

  return (
    <article className="progress-metric">
      <div>
        <span>{title}</span>
        <strong>
          {metric.completed}/{metric.target}
        </strong>
      </div>
      <div className="mini-progress" aria-label={`${title} ${value}% complete`}>
        <span style={{ width: `${value}%` }} />
      </div>
      <p>{metric.label}</p>
      <ProgressInput label="Completed" value={metric.completed} max={metric.target} onChange={onChange} />
    </article>
  );
}

export default function MePage({ token, user, onSessionExpired, onUserLoaded, onLogout, programId, onOpenProgram }) {
  const [loading, setLoading] = useState(Boolean(token));
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const program = getLifestyleProgram(programId);
  const [editableProgress, setEditableProgress] = useState(() => getSavedProgress(program));
  const progressPercent = calculateProgressPercent(editableProgress);

  useEffect(() => {
    setEditableProgress(getSavedProgress(program));
  }, [program.id]);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    setLoading(true);
    setMessage("");

    getCurrentUser(token)
      .then((data) => {
        if (!cancelled) {
          onUserLoaded(data.user);
          setMessageType("success");
          setMessage("Current user loaded successfully.");
        }
      })
      .catch((error) => {
        if (!cancelled) {
          onSessionExpired();
          setMessageType("error");
          setMessage(error.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const updateProgress = (field, completed) => {
    setEditableProgress((current) => {
      const nextProgress = {
        ...current,
        [field]: {
          ...current[field],
          completed,
        },
      };

      saveProgramProgress(program.id, nextProgress);
      return nextProgress;
    });
  };

  const resetProgress = () => {
    resetProgramProgress(program.id);
    setEditableProgress(getDefaultProgress(program));
  };

  return (
    <section className="endpoint-page">
      <p className="eyebrow">My Progress</p>
      <h2>Your selected plan</h2>
      <p>Track the current lifestyle program connected to your session.</p>

      {loading ? (
        <div className="status-card">Loading current user...</div>
      ) : user && token ? (
        <>
          <div className="profile-card progress-profile">
            <div>
              <p className="eyebrow">Member</p>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <button onClick={onLogout}>Log out</button>
          </div>

          <section className={`plan-progress-card ${program.tone}`}>
            <div className="plan-progress-header">
              <div>
                <p className="eyebrow">{program.name} Plan</p>
                <h3>{program.progress.phase}</h3>
                <p>{program.description}</p>
              </div>
              <div className="progress-ring" aria-label={`${progressPercent}% complete`}>
                <strong>{progressPercent}%</strong>
                <span>complete</span>
              </div>
            </div>

            <div className="progress-bar" aria-hidden="true">
              <span style={{ width: `${progressPercent}%` }} />
            </div>

            <div className="progress-meta-grid">
              <article>
                <span>Intensity</span>
                <strong>{program.progress.intensity}</strong>
              </article>
              <article>
                <span>Next milestone</span>
                <strong>{program.progress.nextMilestone}</strong>
              </article>
            </div>

            <div className="progress-metrics-grid">
              <ProgressMetric title="Workout" metric={editableProgress.workout} onChange={(value) => updateProgress("workout", value)} />
              <ProgressMetric title="Diet" metric={editableProgress.diet} onChange={(value) => updateProgress("diet", value)} />
              <ProgressMetric title="Hydration" metric={editableProgress.hydration} onChange={(value) => updateProgress("hydration", value)} />
              <ProgressMetric title="Recovery" metric={editableProgress.recovery} onChange={(value) => updateProgress("recovery", value)} />
            </div>

            <div className="progress-actions">
              <button type="button" onClick={() => onOpenProgram(program.id)}>
                Review {program.name} program
              </button>
              <button className="secondary-button" type="button" onClick={resetProgress}>
                Reset progress
              </button>
            </div>
          </section>
        </>
      ) : (
        <div className="status-card">Log in or register first to call this endpoint.</div>
      )}

      <Message type={messageType}>{message}</Message>
    </section>
  );
}
