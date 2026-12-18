import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["About", "about"],
    ["Skills", "skills"],
    ["Work", "work"],
    ["Services", "services"],
    ["Education", "education"],
    ["Contact", "contact"],
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", isDarkMode ? "#111827" : "#ffffff");
  }, [isDarkMode]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    closeMenu();
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <button className="brand" onClick={() => scrollToSection("hero")} aria-label="Go to home">
          S
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(([label, sectionId]) => (
            <button key={label} onClick={() => scrollToSection(sectionId)}>{label}</button>
          ))}
          <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} aria-label="Toggle theme">
            {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </nav>

        <div className="mobile-actions">
          <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} aria-label="Toggle theme">
            {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map(([label, sectionId]) => (
            <button key={label} onClick={() => scrollToSection(sectionId)}>{label}</button>
          ))}
        </nav>
      )}
    </header>
  );
}
