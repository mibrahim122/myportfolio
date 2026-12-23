import { useEffect } from "react";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Lightweight scroll-reveal: any element with a `data-reveal` attribute fades/slides
 * in once it enters the viewport. Elements stay fully visible when the visitor
 * prefers reduced motion or IntersectionObserver is unavailable.
 * Optional `data-reveal-delay="120"` (ms) staggers items.
 */
const useScrollReveal = () => {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.revealDelay || 0);
          if (delay) el.style.transitionDelay = `${delay}ms`;
          el.classList.add("is-revealed");
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
};

export default useScrollReveal;
