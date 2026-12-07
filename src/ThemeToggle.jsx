import { useState, useEffect } from 'react';
import MoonIcon from '/src/assests/moon-svgrepo-com.svg';
import SunIcon from '/src/assests/sun-svgrepo-com.svg';

export default function ThemeToggle() {
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      console.error("Could not save theme to localStorage.");
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light";
  }

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button type="button" className="theme-toggle-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
      {theme === 'light' ? <img src={MoonIcon} alt="Dark Mode" className="theme-icon" /> : <img src={SunIcon} alt="Light Mode" className="theme-icon" />}
    </button>
  );
}
