"use client";

import Link from "next/link";
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <main
      className={`min-h-screen p-8 transition-colors duration-300 ${
        theme === "light"
          ? "bg-white text-gray-900"
          : "bg-gray-900 text-white"
      }`}
    >
      <nav className="flex gap-4 mb-8 underline">
        <Link href="/home">Home</Link>
        <Link href="/about">About</Link>
      </nav>

      <h1 className="text-3xl font-bold mb-4">Home Page</h1>
      <p className="mb-6">
        Current theme: <strong className="uppercase">{theme}</strong>
      </p>

      <ThemeToggle />
    </main>
  );
}
