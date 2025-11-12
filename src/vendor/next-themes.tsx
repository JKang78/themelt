"use client";

/* eslint-disable react-hooks/set-state-in-effect */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type Theme = string;

type ProviderProps = {
  attribute?: "class" | "data-theme";
  children: React.ReactNode;
  defaultTheme?: Theme;
  enableSystem?: boolean;
  storageKey?: string;
};

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: Theme;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const prefersDark = () =>
  globalThis.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;

export function ThemeProvider({
  attribute = "class",
  children,
  defaultTheme = "system",
  enableSystem = true,
  storageKey = "theme",
}: ProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = useState<Theme>(
    defaultTheme === "system" && enableSystem ? (prefersDark() ? "dark" : "light") : defaultTheme
  );

  const applyTheme = useCallback(
    (nextTheme: Theme) => {
      const root = document.documentElement;
      const applied = nextTheme === "system" && enableSystem ? (prefersDark() ? "dark" : "light") : nextTheme;

      if (attribute === "class") {
        root.classList.remove("light", "dark");
        root.classList.add(applied);
      } else {
        root.setAttribute(attribute, applied);
      }
      setResolvedTheme(applied);
    },
    [attribute, enableSystem]
  );

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey) as Theme | null;
    if (stored) {
      setTheme(stored);
      applyTheme(stored);
    } else {
      applyTheme(theme);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem(storageKey, theme);
  }, [theme, applyTheme, storageKey]);

  useEffect(() => {
    if (!enableSystem) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => {
      setResolvedTheme(media.matches ? "dark" : "light");
      if (theme === "system") {
        applyTheme("system");
      }
    };
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [applyTheme, enableSystem, theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
    }),
    [theme, resolvedTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
