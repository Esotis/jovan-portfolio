import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

// Tema awal dipasang oleh skrip di <head> (layout.tsx); hook ini hanya membaca dan mengubahnya
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => { setTheme((document.documentElement.dataset.theme as Theme) || "dark"); }, []);
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* abaikan */ }
  };
  return { theme, toggle };
}
