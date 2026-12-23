import { useRef } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { THEME_OPTIONS, useTheme } from "../theme/themeStore";

const OPTIONS = {
  light: { label: "Light theme", short: "Light", Icon: Sun },
  dark: { label: "Dark theme", short: "Dark", Icon: Moon },
  system: { label: "Use system theme", short: "System", Icon: Monitor },
};

/**
 * Compact 3-way segmented control (Light / Dark / System).
 * Implemented as an ARIA radiogroup: Tab focuses the active option,
 * Arrow keys move between options, Enter/Space/click selects.
 */
const ThemeToggle = ({ showLabels = false, className = "" }) => {
  const { preference, setPreference } = useTheme();
  const buttonsRef = useRef([]);

  const handleKeyDown = (event, index) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (index + keys[event.key] + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    setPreference(THEME_OPTIONS[next]);
    buttonsRef.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={`theme-toggle ${showLabels ? "w-full" : ""} ${className}`}
    >
      {THEME_OPTIONS.map((value, index) => {
        const { label, short, Icon } = OPTIONS[value];
        const active = preference === value;
        return (
          <button
            key={value}
            ref={(el) => (buttonsRef.current[index] = el)}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            tabIndex={active ? 0 : -1}
            onClick={() => setPreference(value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`theme-toggle-btn ${showLabels ? "flex-1" : ""}`}
            data-active={active}
          >
            <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
            {showLabels && <span className="text-sm font-medium">{short}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
