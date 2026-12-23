import { BadgeCheck, Clock3, MessagesSquare } from "lucide-react";
import { abilities } from "../constants";

// Crisp, theme-aware icons (the original PNGs were tuned for a black background)
const icons = {
  "Quality Focus": BadgeCheck,
  "Reliable Communication": MessagesSquare,
  "On-Time Delivery": Clock3,
};

const FeatureCards = () => (
  <section aria-label="How I work" className="pt-20 md:pt-28">
    <div className="container-page grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
      {abilities.map(({ imgPath, title, desc }, index) => {
        const Icon = icons[title];
        return (
          <div
            key={title}
            data-reveal
            data-reveal-delay={index * 100}
            className="surface-card card-hover flex flex-col gap-3 p-6 md:p-7"
          >
            <div className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-text">
              {Icon ? (
                <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <img src={imgPath} alt="" className="size-6" />
              )}
            </div>
            <h3 className="mt-2 text-lg font-bold text-heading">{title}</h3>
            <p className="text-[0.9375rem] leading-relaxed text-body">{desc}</p>
          </div>
        );
      })}
    </div>
  </section>
);

export default FeatureCards;
