const goldTheme = {
  background: "#0f172a",
  card: "#1e293b",
  cardInner: "#0f172a",
  border: "#334155",

  accent: "#ffd640",

  textPrimary: "#f9fafb",
  textSecondary: "#9ca3af",
  textDisabled: "#6b7280",

  success: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",

  selectedDay: "#7c3aed",
  selectedDayText: "#ffffff",
};


const purpleTheme = {
  background: "#0f0a1a",
  card: "#1e1b2e",
  cardInner: "#0f0a1a",
  border: "#312e81",

  accent: "#8b5cf6",

  textPrimary: "#f5f3ff",
  textSecondary: "#a78bfa",
  textDisabled: "#6b7280",

  success: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",

  selectedDay: "#6366f1",
  selectedDayText: "#ffffff",
};


const emeraldTheme = {
  background: "#022c22",
  card: "#064e3b",
  cardInner: "#022c22",
  border: "#065f46",

  accent: "#10b981",

  textPrimary: "#ecfdf5",
  textSecondary: "#6ee7b7",
  textDisabled: "#6b7280",

  success: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",

  selectedDay: "#059669",
  selectedDayText: "#ffffff",
};


const lightTheme = {
  background: "#d8d9db",
  card: "#e6e6e6",
  cardInner: "#f3f4f6",
  border: "#2563eb",

  accent: "#2563eb", // clean blue accent

  textPrimary: "#111827",
  textSecondary: "#5b616d",
  textContrast: "#fff",
  textDisabled: "#9ca3af",

  success: "#16a34a",
  error: "#dc2626",
  warning: "#d97706",

  selectedDay: "#2563eb",
  selectedDayText: "#ffffff",
};

const questTheme = {
  background: "#0f172a",
  card: "#16213e",
  cardInner: "#1d2b4f",
  border: "#e0c97f",

  accent: "#e0c97f",

  textPrimary: "#d9d9d9",
  textSecondary: "#b5b5b5",
  textContrast: "#000",
  textDisabled: "#666666",

  success: "#7ed957",
  error: "#ff6b6b",
  warning: "#e0c97f",

  selectedDay: "#e0c97f",
  selectedDayText: "#16213e",
};

export const colors = questTheme;
// export const colors = goldTheme;
// export const colors = purpleTheme;
// export const colors = emeraldTheme;
// export const colors = lightTheme;

export function getColors(theme) {
  return theme === "light" ? lightTheme : questTheme
}