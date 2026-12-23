import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, ImageOff, X } from "lucide-react";

import TitleHeader from "../components/TitleHeader";
import { GitHubIcon } from "../components/BrandIcons";
import { githubProfileUrl } from "../constants";

/**
 * Project data.
 * Optional per project:
 *   github: "https://github.com/…/repo"  -> "GitHub" opens this repo (falls back to your GitHub profile)
 *   live:   "https://…"                  -> shows a "Live Demo" link (hidden while empty)
 */
const projectsData = [
  {
    title: "Cross-Platform Mobile Wallet",
    stack: ["React Native", "PostgreSQL", "Neon DB", "Expo Go"],
    description:
      "A responsive mobile wallet for iOS and Android featuring real-time data synchronization, custom state management, and secure ledger balances.",
    img: "./images/project1.png",
    github: "",
    live: "",
  },
  {
    title: "Flash AI Platform",
    stack: ["PERN Stack", "Express", "React", "Node.js"],
    description:
      "A scalable full-stack AI platform with a robust relational database architecture and high-fidelity UI components optimized with Tailwind CSS.",
    img: "./images/Project2.png",
    github: "",
    live: "",
  },
  {
    title: "Employee Management System",
    stack: ["MERN Stack", "JWT", "RBAC", "MongoDB"],
    description:
      "A secure administrative portal featuring custom authentication, role-based access control, and optimized MongoDB aggregation pipelines.",
    img: "./images/Project3.png",
    github: "",
    live: "",
  },
  {
    title: "Full-Stack E-Commerce Platform",
    stack: ["MERN Stack", "Tailwind CSS", "RESTful APIs"],
    description:
      "An end-to-end e-commerce solution with dynamic product listings, secure user authentication, and fully integrated shopping cart workflows.",
    img: "./images/Project4.png",
    github: "",
    live: "",
  },
  {
    title: "MERN Auth Boilerplate",
    stack: ["MERN Stack", "JWT", "OTP Verification", "SMTP"],
    description:
      "A production-ready full-stack authentication boilerplate handling secure user identity lifecycle. Features include JWT token handling, OTP email verification for secure password resets, and seamless state management.",
    img: "./images/Project5.png",
    github: "",
    live: "",
  },
];

/** Thumbnail with a graceful, theme-aware placeholder if the image is missing. */
const ProjectImage = ({ src, alt, className = "" }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-surface-2 text-muted ${className}`}>
        <ImageOff className="size-6" aria-hidden="true" />
        <span className="text-xs font-medium">Preview coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
};

const ProjectLinks = ({ project, size = "sm" }) => (
  <>
    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-primary ${size === "sm" ? "btn-sm" : ""}`}
      >
        Live Demo
        <ExternalLink className="size-4" aria-hidden="true" />
      </a>
    )}
    <a
      href={project.github || githubProfileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-secondary ${size === "sm" ? "btn-sm" : ""}`}
      aria-label={`${project.title} on GitHub (opens in a new tab)`}
    >
      <GitHubIcon className="size-4" />
      GitHub
    </a>
  </>
);

const ProjectModal = ({ project, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="surface-card relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-b-none sm:rounded-2xl md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="icon-btn absolute right-3 top-3 z-10 size-9 shadow-sm"
          aria-label="Close project details"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="aspect-[16/10] w-full shrink-0 border-b border-line md:aspect-auto md:w-1/2 md:border-b-0 md:border-r">
          <ProjectImage src={project.img} alt={project.title} className="size-full" />
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6 md:p-8">
          <h3 id="project-modal-title" className="pr-10 font-display text-2xl font-bold leading-tight text-heading md:text-3xl">
            {project.title}
          </h3>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li key={tech} className="chip chip-accent">
                {tech}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[0.9375rem] leading-[1.7] text-body">{project.description}</p>
          <p className="mt-3 text-[0.9375rem] leading-[1.7] text-body">
            This project demonstrates a scalable architecture, focusing on performance, security, and a
            seamless user experience. Check out the live version or the source code for more details!
          </p>

          <div className="mt-auto flex flex-wrap gap-3 border-t border-line pt-6 [&>a]:flex-1">
            <ProjectLinks project={project} size="md" />
          </div>
        </div>
      </div>
    </div>
  );
};

const AppShowcase = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="work" className="section relative">
      <div className="container-page">
        <TitleHeader
          sub="Selected Work"
          title="Featured Projects"
          description="A showcase of my expertise in delivering scalable, complex applications from concept to deployment."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projectsData.map((project, index) => {
            // An odd last project spans the full row in a horizontal layout on larger screens
            const isWide = projectsData.length % 2 === 1 && index === projectsData.length - 1;
            return (
            <article
              key={project.title}
              data-reveal
              data-reveal-delay={(index % 2) * 100}
              className={`surface-card card-hover group flex flex-col overflow-hidden ${
                isWide ? "md:col-span-2 md:flex-row" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className={`relative block aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-line bg-surface-2 focus-visible:outline-offset-[-3px] ${
                  isWide ? "md:w-1/2 md:border-b-0 md:border-r" : ""
                }`}
                aria-label={`View details: ${project.title}`}
              >
                <ProjectImage
                  src={project.img}
                  alt=""
                  className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className={`flex flex-1 flex-col p-6 md:p-7 ${isWide ? "lg:p-9" : ""}`}>
                <h3 className="font-display text-xl font-bold leading-snug text-heading">
                  {project.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[0.9375rem] leading-relaxed text-body">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  <ProjectLinks project={project} />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="link-accent ml-auto"
                  >
                    View Details
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}
    </section>
  );
};

export default AppShowcase;
