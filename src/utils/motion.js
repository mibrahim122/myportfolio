/** True when the visitor asked the OS to minimise motion. Animations should be skipped. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
