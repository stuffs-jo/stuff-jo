import React, { createContext, useContext, useEffect, useState } from "react";

type DarkCtx = { isDark: boolean; toggle: () => void };
const DarkContext = createContext<DarkCtx>({ isDark: false, toggle: () => {} });

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = window.localStorage.getItem("stuffjo-dark");
    if (stored !== null) return stored === "1";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("stuffjo-dark", isDark ? "1" : "0");
  }, [isDark]);

  return (
    <DarkContext.Provider value={{ isDark, toggle: () => setIsDark((d) => !d) }}>
      {children}
    </DarkContext.Provider>
  );
}

export function useDarkMode() {
  return useContext(DarkContext);
}
