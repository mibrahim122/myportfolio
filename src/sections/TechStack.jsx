import { Code2, Database, Server, Wrench } from "lucide-react";

import TitleHeader from "../components/TitleHeader";
import TechIconCardExperience from "../components/models/tech_logos/TechIconCardExperience";
import { skillGroups, techStackIcons } from "../constants";

const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

const TechStack = () => {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <TitleHeader
          title="How I Can Contribute & My Key Skills"
          sub="🤝 What I Bring to the Table"
        />

        {/* Interactive 3D role cards */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 md:gap-5">
          {techStackIcons.map((techStackIcon, index) => (
            <div
              key={techStackIcon.name}
              data-reveal
              data-reveal-delay={index * 80}
              className={`surface-card card-hover group flex flex-col items-center overflow-hidden ${
                index === techStackIcons.length - 1 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <div className="relative h-36 w-full cursor-grab bg-gradient-to-b from-surface-2 to-surface active:cursor-grabbing md:h-44">
                <TechIconCardExperience model={techStackIcon} />
              </div>
              <p className="w-full border-t border-line px-3 py-3.5 text-center text-sm font-semibold text-heading md:text-[0.9375rem]">
                {techStackIcon.name}
              </p>
            </div>
          ))}
        </div>

        {/* Categorised skills */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {skillGroups.map(({ category, skills }, index) => {
            const Icon = categoryIcons[category] ?? Code2;
            return (
              <div
                key={category}
                data-reveal
                data-reveal-delay={index * 80}
                className="surface-card p-5 md:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent-soft-text">
                    <Icon className="size-[1.125rem]" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-heading">{category}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
