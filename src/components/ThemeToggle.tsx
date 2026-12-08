"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const favicon = document.getElementById("theme-favicon");
    if (isDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      favicon?.setAttribute("href", "/icon-light.svg");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      favicon?.setAttribute("href", "/icon-dark.svg");
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="p-2 rounded-full text-zinc-600 hover:text-zinc-950 hover:bg-zinc-900/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
    >
      <Sun size={15} className="hidden dark:block" />
      <Moon size={15} className="block dark:hidden" />
    </button>
  );
}
