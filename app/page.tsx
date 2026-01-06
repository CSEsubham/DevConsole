// app/page.tsx
"use client";
import { useState } from "react";
import LandingPage from "./Pages/LandingPage";
import DashboardPage from "./Pages/DashboardPage";
import AuthPage from "./Pages/AuthPage"; // <--- NEW IMPORT!

export default function Home() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showAuth, setShowAuth] = useState(false); // State to show Auth Page
  const [theme, setTheme ] = useState<"dark" | "light">("dark"); 

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleLogout = () => {
    setShowDashboard(false);
    setShowAuth(false);
  };

  const handleLoginSuccess = () => {
    setShowAuth(false);
    setShowDashboard(true);
  };

  const currentPage = () => {
    if (showDashboard) {
      return (

        <DashboardPage 

          onLogout={handleLogout} 
          theme={theme} 
          toggleTheme={toggleTheme} 
        />
      );
    }
    
    if (showAuth) {
      return (
        <AuthPage 
          onLogin={handleLoginSuccess} 
          theme={theme}
        />
      );
    }

    // Default view: Landing Page
    return (
      <LandingPage 
        onStart={() => setShowAuth(true)} // Clicking Start goes to Auth
        theme={theme} 
        toggleTheme={toggleTheme} 
      />
    );
  };

  return (
    <main className={theme}>
      {currentPage()}
    </main>
  );
}