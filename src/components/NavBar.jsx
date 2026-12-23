import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../constants";
import ThemeToggle from "./ThemeToggle";

const sectionIds = navLinks.map(({ link }) => link.replace("#", ""));

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const progressRef = useRef(null);

  // Frosted-glass state + scroll progress (progress is written straight to the DOM to avoid re-renders)
  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      setScrolled(scrollTop > 10);
      const max = scrollHeight - clientHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? scrollTop / max : 0})`;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));

    // Clear the highlight when scrolled back up to the hero
    const hero = document.getElementById("hero");
    const heroObserver = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActiveId(""),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (hero) heroObserver.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  // Close the mobile menu with Escape or when resizing up to desktop
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const linkIsActive = (link) => activeId === link.replace("#", "");

  return (
    <header className={`site-header ${scrolled || isOpen ? "is-scrolled" : ""} ${isOpen ? "menu-open" : ""}`}>
      <div className="container-page flex h-16 md:h-[4.5rem] items-center justify-between gap-4">
        {/* Logo */}
        <a href="#hero" className="logo" aria-label="M Ibrahim.dev — back to top">
          M Ibrahim<span className="text-accent">.dev</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ link, name }) => (
              <li key={name}>
                <a
                  href={link}
                  className="nav-link"
                  aria-current={linkIsActive(link) ? "true" : undefined}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary btn-sm">
            Contact Me
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="icon-btn lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="lg:hidden border-t border-line max-h-[calc(100dvh-4rem)] overflow-y-auto"
      >
        <div className="container-page pt-2 pb-6">
          <nav aria-label="Mobile">
            <ul>
              {navLinks.map(({ link, name }) => (
                <li key={name}>
                  <a
                    href={link}
                    onClick={() => setIsOpen(false)}
                    className="mobile-link"
                    aria-current={linkIsActive(link) ? "true" : undefined}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Theme</p>
            <ThemeToggle showLabels />
          </div>

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="btn btn-primary mt-5 w-full"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-accent/80"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
};

export default NavBar;
