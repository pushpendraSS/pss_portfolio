export type ThemeMode = "dark" | "light";

const STORAGE_KEY = "ps-theme";
const THEME_EVENT = "ps-theme-change";

export function getTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme;
    if (attr === "light" || attr === "dark") return attr;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return "dark";
}

export function setTheme(mode: ThemeMode): ThemeMode {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = mode;
    const metaTheme = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    if (metaTheme) {
      metaTheme.content = mode === "light" ? "#f2f5f3" : "#050a08";
    }
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Ignore storage access errors
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<{ theme: ThemeMode }>(THEME_EVENT, {
        detail: { theme: mode },
      })
    );
  }

  return mode;
}

export function toggleTheme(): ThemeMode {
  return setTheme(getTheme() === "dark" ? "light" : "dark");
}

export function onThemeChange(listener: (theme: ThemeMode) => void): () => void {
  const handler = (event: Event) => {
    const detail = (event as CustomEvent<{ theme: ThemeMode }>).detail;
    if (detail?.theme) listener(detail.theme);
  };
  window.addEventListener(THEME_EVENT, handler);
  return () => window.removeEventListener(THEME_EVENT, handler);
}
