"use client";

import { useEffect, useState } from "react";

export default function ThemeButton() {
  const [theme, setTheme] = useState("light");

  // The script in layout.js has already picked the theme; match it.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
  }, []);

  const next = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable: the choice lasts until the page is reloaded.
    }
  }

  return (
    <button type="button" className="theme-button" onClick={toggle}>
      {next === "dark" ? "Dark mode" : "Light mode"}
    </button>
  );
}
