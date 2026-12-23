import { CalendarDays, Quote } from "lucide-react";

import { expCards } from "../constants";
import TitleHeader from "../components/TitleHeader";

const ExperienceSection = () => {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <TitleHeader title="Professional Work Experience" sub="💼 My Career Overview" />

        <ol className="relative mx-auto mt-14 max-w-4xl space-y-8 md:mt-16 md:space-y-10">
          {/* Vertical timeline line */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[8px] top-4 w-px bg-line-strong/70"
          />

          {expCards.map((card) => (
            <li key={card.title} className="relative pl-9 md:pl-12" data-reveal>
              <span className="timeline-dot" aria-hidden="true" />

              <article className="surface-card card-hover p-6 md:p-8">
                {/* Header: role / company / date */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <img
                      src={card.logoPath}
                      alt=""
                      className="size-11 shrink-0 rounded-full md:size-12"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold leading-snug text-heading md:text-xl">
                        {card.title}
                      </h3>
                      <div className="logo-plate mt-2.5">
                        <img src={card.imgPath} alt="Company logo" className="h-4 w-auto md:h-5" loading="lazy" />
                      </div>
                    </div>
                  </div>

                  <p className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted md:text-sm">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    <time>{card.date}</time>
                  </p>
                </div>

                {/* Responsibilities */}
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">
                  Responsibilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {card.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3 text-[0.9375rem] leading-relaxed text-body">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>

                {/* Feedback */}
                <figure className="mt-6 flex gap-3 rounded-xl border border-line bg-surface-2 p-4 md:p-5">
                  <Quote className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  <blockquote className="text-sm italic leading-relaxed text-body md:text-[0.9375rem]">
                    {card.review}
                  </blockquote>
                </figure>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
