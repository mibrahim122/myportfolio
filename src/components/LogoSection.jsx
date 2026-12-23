import { logoIconsList } from "../constants";

const LogoIcon = ({ icon, hidden }) => (
  <div className="marquee-item flex items-center justify-center px-5 md:px-7" aria-hidden={hidden || undefined}>
    <img
      src={icon.imgPath}
      alt={hidden ? "" : icon.name || "Company logo"}
      loading="lazy"
      className="h-8 w-auto opacity-70 transition-opacity duration-300 hover:opacity-100 dark:opacity-80"
    />
  </div>
);

const LogoSection = () => (
  <div className="relative border-y border-line bg-surface/50 py-8 md:py-10">
    <div className="gradient-edge left" />
    <div className="gradient-edge right" />

    <div className="marquee">
      <div className="marquee-box">
        {logoIconsList.map((icon, index) => (
          <LogoIcon key={`a-${index}`} icon={icon} />
        ))}
        {/* Duplicate set for a seamless loop (hidden from screen readers) */}
        {logoIconsList.map((icon, index) => (
          <LogoIcon key={`b-${index}`} icon={icon} hidden />
        ))}
      </div>
    </div>
  </div>
);

export default LogoSection;
