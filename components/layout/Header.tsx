"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Expérience", href: "#experience" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [theme, setTheme] = useState("dark");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    const initial = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem("theme", next);
  };

  const isActive = (href: string) => {
    if (href.startsWith("#")) {
      return false;
    }
    const cleaned = pathname?.replace(/\/$/, "") || "/";
    const linkCleaned = href.replace(/\/$/, "");
    return cleaned === linkCleaned;
  };

  const navItems = links;

  return (
    <div className="relative">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-gray-950/20 backdrop-blur-md text-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <a href="/" className="flex items-center gap-2">
            <h3 className="text-[#69c7c7] text-3xl font-bold drop-shadow-[1.5px_1.5px_0_#7836cf]">Wendtoin</h3>
          </a>

          <ul className="hidden items-center space-x-6 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link font-bold transition-colors duration-300 ${
                    isActive(item.href) ? "text-[#7d2dac]" : "text-white hover:text-[#7d2dac]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#7836cf]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-[#7836cf]"
              >
                <Github className="h-5 w-5" />
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Changer thème"
              className="rounded-full border border-white/40 bg-slate-900/80 p-2 text-white hover:bg-slate-800"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Ouvrir menu mobile"
              className="md:hidden rounded-full border border-white/40 bg-slate-900/80 p-2 text-white"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <>
          <button
            aria-label="Fermer overlay"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
          />
          <div className="fixed right-0 top-0 z-50 h-full w-64 bg-gray-900 p-4 md:hidden">
            <div className="mb-6 flex items-center justify-between">
              <a href="/" className="text-2xl font-bold text-[#69c7c7]">LRC</a>
              <button onClick={() => setIsMenuOpen(false)} aria-label="Fermer menu" className="rounded-full border border-white/30 p-2 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex flex-col gap-4 text-lg">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="nav-link-mobile font-bold text-white transition-colors duration-300 hover:text-[#69c7c7]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3 text-white">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#7836cf]">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#7836cf]">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
