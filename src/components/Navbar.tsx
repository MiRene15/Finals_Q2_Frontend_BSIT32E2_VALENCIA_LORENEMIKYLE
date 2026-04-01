import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, themes, setTheme } = useTheme();

  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">Finals Q2</p>
        <h1>Todo Flow Console</h1>
      </div>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          Tasks
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          About
        </NavLink>
      </nav>

      <label className="theme-switcher">
        <span>Theme</span>
        <select value={theme} onChange={(event) => setTheme(event.target.value as typeof theme)}>
          {themes.map((themeOption) => (
            <option key={themeOption} value={themeOption}>
              {themeOption}
            </option>
          ))}
        </select>
      </label>
    </header>
  );
}
