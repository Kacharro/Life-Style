import { PROGRESS_KEY, PROGRESS_VERSION, PROGRESS_VERSION_KEY } from "../config/api";

const progressFields = ["workout", "diet", "hydration", "recovery"];

function readProgressStore() {
  if (localStorage.getItem(PROGRESS_VERSION_KEY) !== PROGRESS_VERSION) {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.setItem(PROGRESS_VERSION_KEY, PROGRESS_VERSION);
  }

  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
  } catch {
    return {};
  }
}

function writeProgressStore(store) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
}

export function getDefaultProgress(program) {
  return progressFields.reduce((progress, field) => {
    progress[field] = {
      ...program.progress[field],
    };
    return progress;
  }, {});
}

export function getSavedProgress(program) {
  const saved = readProgressStore()[program.id];
  const defaults = getDefaultProgress(program);

  if (!saved) {
    return defaults;
  }

  return progressFields.reduce((progress, field) => {
    progress[field] = {
      ...defaults[field],
      completed: Number.isFinite(saved[field]?.completed) ? saved[field].completed : defaults[field].completed,
    };
    return progress;
  }, {});
}

export function saveProgramProgress(programId, progress) {
  const store = readProgressStore();
  store[programId] = progressFields.reduce((nextProgress, field) => {
    nextProgress[field] = { completed: progress[field].completed };
    return nextProgress;
  }, {});
  writeProgressStore(store);
}

export function resetProgramProgress(programId) {
  const store = readProgressStore();
  delete store[programId];
  writeProgressStore(store);
}

export function calculateProgressPercent(progress) {
  const total = progressFields.reduce((sum, field) => {
    return sum + progress[field].completed / progress[field].target;
  }, 0);

  return Math.round((total / progressFields.length) * 100);
}
