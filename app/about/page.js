"use client";

import Link from "next/link";
import Navigation from "../components/Navigation";
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";

export default function AboutPage() {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-white text-gray-900"
          : "bg-gray-900 text-white"
      }`}
    >
      <Navigation />
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-4">About this course</h1>
        <p className="mb-6">
          This course covers the fundamentals of building modern web applications
          with Next.js, including routing, styling, API routes, and rendering.
        </p>

        <p className="mb-4">
          Current theme: <strong className="uppercase">{theme}</strong>
        </p>
        <ThemeToggle />

        <div className="mt-6">
          <Link href="/" className="underline">
            Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
