"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { personalData } from "../data/portfolioData";
import { useLanguage } from "../hooks/useLanguage";

type Theme = "light" | "dark";
const themeChangeEvent = "portfolio-theme-change";

function subscribeToTheme(callback: () => void) {
  const handleChange = () => callback();
  window.addEventListener(themeChangeEvent, handleChange);
  return () => window.removeEventListener(themeChangeEvent, handleChange);
}

function getThemeSnapshot(): Theme | null {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "light";
}

function getServerThemeSnapshot(): Theme | null {
  return null;
}

const pageNavLinks = [
  { key: "home", href: "#home", id: "home" },
  { key: "tech-stack", href: "#tech-stack", id: "tech-stack" },
  { key: "projects", href: "#projects", id: "projects" },
  { key: "experience", href: "#experience", id: "experience" },
  { key: "education", href: "#education", id: "education" },
  { key: "certifications", href: "#certifications", id: "certifications" },
  { key: "contact", href: "#contact", id: "contact" },
] as const;

const legacyNavLinks = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "project", href: "/project" },
  { key: "contact", href: "/contact" },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const pathname = usePathname();
  const isHome = pathname === "/";
  const links = isHome ? pageNavLinks : legacyNavLinks;

  useEffect(() => {
    let frameId: number | null = null;

    const updateScrollState = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
            : 0;

        setScrolled(window.scrollY > 20);
        setShowBackToTop(window.scrollY > 320);
        setScrollProgress(progress);
        frameId = null;
      });
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = pageNavLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const updateActiveSection = () => {
      const current = sections.filter(
        (section) => section.getBoundingClientRect().top <= 120,
      );
      setActiveSection(current[current.length - 1]?.id ?? sections[0].id);
    };

    const observer = new IntersectionObserver(updateActiveSection, {
      rootMargin: "-100px 0px -60% 0px",
      threshold: [0, 0.1, 0.5],
    });

    sections.forEach((section) => observer.observe(section));
    updateActiveSection();

    return () => observer.disconnect();
  }, [isHome]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event(themeChangeEvent));

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      console.warn("Unable to save the portfolio theme preference.", error);
    }
  };

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-1"
        role="progressbar"
        aria-label={t.navbar.scrollProgressLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <span
          className="block h-full bg-[var(--theme-accent)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label={t.navbar.mainNavLabel}
        className={`fixed left-0 right-0 top-0 z-50 border-b bg-[var(--theme-nav)] backdrop-blur-xl transition-colors duration-300 ${
          scrolled
            ? "border-[var(--theme-border)] shadow-[0_4px_18px_var(--theme-shadow)]"
            : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-[var(--theme-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
          >
            <span>{personalData.shortName}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)] transition-transform group-hover:scale-150" />
          </Link>

          <div className="hidden items-center gap-3 xl:flex">
            {links.map((link) => {
              const label = isHome
                ? t.navbar.pageLinks[link.key as keyof typeof t.navbar.pageLinks]
                : t.navbar.legacyLinks[link.key as keyof typeof t.navbar.legacyLinks];
              const isActive = isHome
                ? activeSection === ("id" in link ? link.id : "")
                : pathname === link.href;
              const className = `relative py-2 text-xs font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[var(--theme-accent)] after:transition-all ${
                isActive
                  ? "text-[var(--theme-text)] after:w-full"
                  : "text-[var(--theme-muted)] after:w-0 hover:text-[var(--theme-text)] hover:after:w-full"
              }`;

              return isHome ? (
                <a
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={className}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={className}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label={t.navbar.languageSwitcherLabel}
              className="inline-flex h-11 items-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] p-1"
            >
              {(["id", "en"] as const).map((option) => {
                const isSelected = language === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLanguage(option)}
                    aria-pressed={isSelected}
                    className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-[11px] font-semibold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] ${
                      isSelected
                        ? "bg-[var(--theme-accent)] text-[var(--theme-on-accent)]"
                        : "text-[var(--theme-muted)] hover:text-[var(--theme-text)]"
                    }`}
                  >
                    {option.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === null
                  ? t.navbar.theme.toggle
                  : theme === "dark"
                    ? t.navbar.theme.enableLight
                    : t.navbar.theme.enableDark
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
            >
              <span className={theme === null ? "opacity-0" : undefined}>
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] xl:hidden"
              aria-label={isOpen ? t.navbar.menu.close : t.navbar.menu.open}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full flex max-h-[calc(100svh-4rem)] flex-col gap-1 overflow-y-auto border-b border-[var(--theme-border)] bg-[var(--theme-background)] px-5 py-3 shadow-[0_12px_30px_var(--theme-shadow)] xl:hidden"
          >
            {links.map((link) => {
              const label = isHome
                ? t.navbar.pageLinks[link.key as keyof typeof t.navbar.pageLinks]
                : t.navbar.legacyLinks[link.key as keyof typeof t.navbar.legacyLinks];
              const isActive = isHome
                ? activeSection === ("id" in link ? link.id : "")
                : pathname === link.href;
              const className = `min-h-11 border-b border-[var(--theme-border)] py-3 text-sm font-medium transition-colors last:border-b-0 ${
                isActive
                  ? "text-[var(--theme-text)]"
                  : "text-[var(--theme-muted)] hover:text-[var(--theme-text)]"
              }`;

              return isHome ? (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={className}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={className}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.navbar.backToTop}
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] shadow-[0_10px_28px_var(--theme-shadow)] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] sm:bottom-7 sm:right-7"
        >
          <ArrowUp size={19} />
        </button>
      )}
    </>
  );
}
