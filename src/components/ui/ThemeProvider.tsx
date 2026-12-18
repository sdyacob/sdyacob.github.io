"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export type ObservatoryTheme = "obsidian" | "cryo";
export type AccentSpectrum = "electric" | "cyan" | "violet";

interface ThemeContextValue {
  theme: ObservatoryTheme;
  setTheme: (theme: ObservatoryTheme) => void;
  toggleTheme: () => void;
  accent: AccentSpectrum;
  setAccent: (accent: AccentSpectrum) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  customCursor: boolean;
  setCustomCursor: (v: boolean) => void;
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ObservatoryTheme>("obsidian");
  const [accent, setAccent] = useState<AccentSpectrum>("electric");
  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [reducedMotionOverride, setReducedMotionOverride] = useState<
    boolean | null
  >(null);
  const reducedMotion = reducedMotionOverride ?? systemReducedMotion;

  const [customCursor, setCustomCursor] = useState<boolean>(true);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-accent", accent);
  }, [theme, accent]);

  useEffect(() => {
    if (customCursor && !reducedMotion) {
      document.body.classList.add("custom-cursor-enabled");
    } else {
      document.body.classList.remove("custom-cursor-enabled");
    }
  }, [customCursor, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "obsidian" ? "cryo" : "obsidian"));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        accent,
        setAccent,
        reducedMotion,
        setReducedMotion: setReducedMotionOverride,
        customCursor,
        setCustomCursor,
        commandOpen,
        setCommandOpen,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useObservatoryTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useObservatoryTheme must be used inside ThemeProvider");
  }
  return ctx;
}
