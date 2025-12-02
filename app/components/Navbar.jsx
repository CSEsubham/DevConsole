// app/components/Navbar.jsx
"use client";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ theme, toggleTheme, onLogin, onDemoClick }) {
  const isDark = theme === 'dark';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 1. FIX: Changed href from "#video" to "#demo-section" to match LandingPage
  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Docs", href: "#docs" },
    { name: "Demo", href: "#demo-section" }, 
  ];

  // Helper to handle smooth scrolling for the Demo link
  const handleNavClick = (e, linkName) => {
    if (linkName === "Demo" && onDemoClick) {
      e.preventDefault(); // Stop default anchor jump
      onDemoClick();      // Use the smooth scroll function from LandingPage
      setIsMobileMenuOpen(false); // Close mobile menu if open
    } else {
       setIsMobileMenuOpen(false); // Just close menu for other links
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 w-full flex justify-between items-center px-6 md:px-12 py-4 z-50 backdrop-blur-md border-b transition-all duration-300 
        ${isDark 
          ? 'bg-black/20 border-white/10 text-white' 
          : 'bg-white/20 border-black/5 text-black'}`}
      >
        <div className="text-2xl font-bold tracking-widest flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
          DEVCONSOLE
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              // 2. FIX: Attach click handler to use the smooth scroll function for Demo
              onClick={(e) => handleNavClick(e, link.name)}
              className={`text-sm font-medium transition hover:text-purple-500 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {link.name}
            </a>
          ))}
          
          <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full transition ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="flex items-center gap-3">
            <button 
              onClick={onLogin}
              className={`px-5 py-2 text-sm border rounded-full transition font-medium
              ${isDark ? 'border-white/30 hover:bg-white hover:text-black' : 'border-black/30 hover:bg-black hover:text-white'}`}
            >
              Login
            </button>
            <button 
              onClick={onLogin}
              className="px-5 py-2 bg-purple-600 text-white text-sm rounded-full font-semibold hover:bg-purple-500 transition shadow-lg shadow-purple-500/30"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* MOBILE TOGGLE */}
        <div className="md:hidden flex items-center gap-4">
           <button onClick={toggleTheme} className="p-2 rounded-full bg-white/10">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-16 left-0 w-full p-6 z-40 border-b md:hidden
            ${isDark ? 'bg-zinc-900 border-white/10' : 'bg-white border-gray-200'}`}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={(e) => handleNavClick(e, link.name)} 
                    className="text-lg font-medium"
                >
                    {link.name}
                </a>
              ))}
              <hr className={`border-t ${isDark ? 'border-white/10' : 'border-black/10'}`} />
              <button onClick={onLogin} className="text-left text-lg font-medium">Login</button>
              <button onClick={onLogin} className="text-left text-lg font-medium text-purple-500">Get Started</button>
              
              {/* Removed duplicate "Demo" button here since it is now covered by the navLinks map above */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}