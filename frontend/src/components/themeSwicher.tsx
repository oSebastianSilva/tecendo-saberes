"use client";

import { useTheme } from "../app/contexts/theme.context";

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn border-0 px-2 me-2"
      aria-label="Mudar tema"
    >
      {theme === "light" ? (
        <i className="bi bi-moon-stars-fill"></i>
      ) : (
        <i className="bi bi-sun-fill"></i>
      )}
    </button>
  );
}
