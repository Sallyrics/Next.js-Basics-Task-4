"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./home/home.module.css";
import Navigation from "./components/Navigation";
import Title from "./components/Title";
import Button from "./components/Button";
import Card from "./components/Card";
import AppLayout from "./components/AppLayout";
import Alert from "./components/Alert";
import ProfileCard from "./components/ProfileCard";
import ContactForm from "./components/ContactForm";
import { useTheme } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  const { theme } = useTheme();

  return (
    <AppLayout>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: theme === "light" ? "#ffffff" : "#121212",
          color: theme === "light" ? "#111111" : "#f5f5f5",
          transition: "all 0.3s ease",
        }}
      >
        <Navigation />
        <main className={styles.container}>
          <div style={{ marginBottom: "1rem" }}>
            <p>
              Current theme: <strong>{theme}</strong>
            </p>
            <ThemeToggle />
          </div>

          <Alert />
          <Title />
          <Image
            src="/next.svg"
            alt="Next.js Logo"
            width={180}
            height={38}
            priority
          />
          <h1 className={styles.title}>Sally&apos;s Next.js Portfolio</h1>
          <p className={styles.description}>
            Welcome to my Next.js application! I built this site to practice
            modern web development, routing, and React components.
          </p>
          <Link href="/about" className={styles.link}>
            Go to About Page
          </Link>
          <Button />

          <ProfileCard
            name="Sally"
            role="Next.js Developer"
            bio="Building modern web apps with React and Next.js."
            bgColor="#1e3a8a"
            accentColor="#60a5fa"
          />
          <ProfileCard
            name="David"
            role="UI Designer"
            bio="Combining CSS Modules, inline styles, and Tailwind."
            bgColor="#064e3b"
            accentColor="#34d399"
          />

          <Card
            bgColor="#0070f3"
            title="Blue Card"
            description="Styled dynamically with a blue background."
          />
          <Card
            bgColor="#10b981"
            title="Green Card"
            description="Styled dynamically with a green background."
          />

          <ContactForm />
        </main>
      </div>
    </AppLayout>
  );
}
