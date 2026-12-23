import { Quote, Star } from "lucide-react";

import { testimonials } from "../constants";
import TitleHeader from "../components/TitleHeader";

const Testimonials = () => {
  return (
    <section id="testimonials" className="section">
      <div className="container-page">
        <TitleHeader title="What People Say About Me?" sub="⭐️ Customer feedback highlights" />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              data-reveal
              data-reveal-delay={(index % 3) * 100}
              className="surface-card card-hover relative flex flex-col p-6 md:p-7"
            >
              <Quote
                className="absolute right-6 top-6 size-8 text-accent opacity-15"
                aria-hidden="true"
              />

              <div className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-[0.9375rem] leading-[1.7] text-body">
                “{testimonial.review}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <img
                  src={testimonial.imgPath}
                  alt=""
                  loading="lazy"
                  className="size-10 rounded-full object-cover ring-2 ring-line"
                />
                <div>
                  <p className="text-sm font-semibold text-heading">{testimonial.name}</p>
                  <p className="text-sm text-muted">{testimonial.mentions}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
