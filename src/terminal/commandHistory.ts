const STORAGE_HISTORY_KEY = "ps-cmd-history";
const MAX_HISTORY = 60;

let history: string[] = [];

// Hydrate persisted command cache from localStorage
try {
  const raw = window.localStorage.getItem(STORAGE_HISTORY_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      history = parsed
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .slice(-MAX_HISTORY);
    }
  }
} catch {
  // Ignore storage errors
}

function persistHistory() {
  try {
    window.localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage errors
  }
}

export function getCommandHistory(): string[] {
  return history;
}

export function pushCommandHistory(rawCmd: string) {
  const cmd = rawCmd.trim();
  if (!cmd) return;
  if (history.length > 0 && history[history.length - 1] === cmd) return;
  history.push(cmd);
  if (history.length > MAX_HISTORY) {
    history = history.slice(-MAX_HISTORY);
  }
  persistHistory();
}

export function clearCommandHistory() {
  history = [];
  persistHistory();
}
