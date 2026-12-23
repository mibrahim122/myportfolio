import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, Download } from "lucide-react";

import AnimatedCounter from "../components/AnimatedCounter";
import { prefersReducedMotion } from "../utils/motion";

const Hero = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".hero-text",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power2.out" }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative isolate overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24"
    >
      {/* Subtle architectural grid + soft accent wash */}
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-glow -z-10" />

      <div className="container-page flex flex-col items-center text-center">
        <p className="hero-text eyebrow flex-wrap justify-center gap-x-2 gap-y-0.5 rounded-2xl text-center text-xs sm:rounded-full sm:text-[0.8125rem]">
          <span className="hidden size-1.5 shrink-0 rounded-full bg-accent sm:inline-block" aria-hidden="true" />
          <span className="whitespace-nowrap">Hi, I&apos;m Muhammad Ibrahim</span>
          <span className="hidden opacity-60 min-[380px]:inline" aria-hidden="true">•</span>
          <span className="whitespace-nowrap">Full-Stack Developer</span>
        </p>

        <h1 className="hero-text mt-7 max-w-4xl text-balance font-display text-[2.25rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-heading sm:text-5xl md:text-6xl lg:text-[4rem]">
          Crafting Scalable Web Applications with the{" "}
          <span className="whitespace-nowrap text-accent">MERN Stack</span>
        </h1>

        <p className="hero-text mt-6 max-w-2xl text-balance text-base leading-[1.7] text-body md:text-lg">
          I&apos;m a passionate Full-Stack Developer. I build dynamic, responsive, and
          high-performance digital experiences from frontend to backend.
        </p>

        <div className="hero-text mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a href="#work" className="btn btn-primary btn-lg group">
            See My Work
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={`${import.meta.env.BASE_URL}MyResume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-lg"
            aria-label="My Resume (PDF, opens in a new tab)"
          >
            <Download className="size-4" aria-hidden="true" />
            My Resume
          </a>
        </div>
      </div>

      <div className="container-page mt-20 md:mt-24">
        <AnimatedCounter />
      </div>
    </section>
  );
};

export default Hero;
