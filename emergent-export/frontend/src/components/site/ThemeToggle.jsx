import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export const ThemeToggle = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("blvxx-theme", next ? "dark" : "light");
    setDark(next);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      data-testid="nav-theme-toggle-button"
      aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
      className="grid h-10 w-10 place-items-center rounded-full glass text-foreground transition-transform duration-300 hover:rotate-12"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
};
