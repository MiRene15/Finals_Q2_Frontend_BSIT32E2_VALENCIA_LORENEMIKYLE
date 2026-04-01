import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { ThemeName } from "../types/todo";

type ThemeContextValue = {
  theme: ThemeName;
  themes: ThemeName[];
  setTheme: (theme: ThemeName) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEMES: ThemeName[] = ["sunrise", "ocean", "graphite"];

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>("sunrise");

  const value = useMemo(
    () => ({
      theme,
      themes: THEMES,
      setTheme
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div className={`theme-root theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
