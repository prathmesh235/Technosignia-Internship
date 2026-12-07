import { useEffect } from "react";
import useLocalStorage from "../utils/useLocalStorage";

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage("stp_theme", "light", v => v === "light" || v === "dark");
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return (
    <button type="button" className="theme-btn" onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
}