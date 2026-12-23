import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { counterItems } from "../constants";
import { prefersReducedMotion } from "../utils/motion";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const counterRef = useRef(null);
  const countersRef = useRef([]);
  const reduceMotion = prefersReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion) return;

      gsap.set(countersRef.current, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#counter",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      countersRef.current.forEach((counter, index) => {
        const numberElement = counter.querySelector(".counter-number");
        const item = counterItems[index];
        const state = { value: 0 };

        tl.to(counter, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, index * 0.12);
        tl.to(
          state,
          {
            value: item.value,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              numberElement.textContent = `${Math.round(state.value)}${item.suffix}`;
            },
          },
          index * 0.12
        );
      });
    },
    { scope: counterRef }
  );

  return (
    <div id="counter" ref={counterRef}>
      <dl className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {counterItems.map((item, index) => (
          <div
            key={item.label}
            ref={(el) => el && (countersRef.current[index] = el)}
            className="surface-card flex flex-col-reverse justify-center p-5 md:p-7"
          >
            <dt className="mt-1 text-sm text-muted md:text-base">{item.label}</dt>
            <dd className="counter-number font-display text-3xl font-extrabold tracking-tight text-heading md:text-4xl">
              {reduceMotion ? item.value : 0}
              {item.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default AnimatedCounter;
