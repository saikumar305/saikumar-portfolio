import { useEffect, useLayoutEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? "light");
  const isDark = theme === "dark";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function updateSystemTheme() {
      if (!document.documentElement.hasAttribute("data-theme-chosen")) {
        setTheme(preference.matches ? "dark" : "light");
      }
    }

    updateSystemTheme();
    preference.addEventListener("change", updateSystemTheme);
    return () => preference.removeEventListener("change", updateSystemTheme);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = getComputedStyle(root).getPropertyValue("--paper").trim();
    }
  }, [theme]);

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.themeChosen = "";
    setTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Keep the current visit usable when storage is unavailable.
    }
  }

  return (
    <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={isDark} title="Toggle dark mode" onClick={toggleTheme}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
          </>
        ) : (
          <path d="M20.8 15.2A8.7 8.7 0 0 1 8.9 3.1a9 9 0 1 0 11.9 12.1Z" />
        )}
      </svg>
    </button>
  );
}
