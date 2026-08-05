import { useTheme } from "../context/useTheme";

function ThemeToggle({ floating = false }) {
    const { theme, toggleTheme } = useTheme();
    const nextTheme = theme === "dark" ? "light" : "dark";
    const label = `Switch to ${nextTheme} mode`;

    return (
        <button
            type="button"
            className={`hms-theme-toggle ${floating ? "hms-theme-toggle-floating" : ""}`}
            onClick={toggleTheme}
            aria-label={label}
            aria-pressed={theme === "dark"}
            title={label}
        >
            <i className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"}`} aria-hidden="true"></i>
            <span className="visually-hidden">{label}</span>
        </button>
    );
}

export default ThemeToggle;
