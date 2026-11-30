"use client";

import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 16px",
        cursor: "pointer",
        borderRadius: "6px",
        border: "1px solid currentColor",
        background: "transparent",
        color: "inherit",
        fontWeight: "bold",
        marginBottom: "1rem",
      }}
    >
      Switch to {theme === "light" ? "Dark 🌙" : "Light ☀️"} Mode
    </button>
  );
}
