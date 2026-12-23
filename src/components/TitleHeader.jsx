/**
 * Consistent section heading: small eyebrow badge, title, optional supporting text.
 */
const TitleHeader = ({ title, sub, description, id }) => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center" data-reveal>
      {sub && <p className="eyebrow">{sub}</p>}
      <h2
        id={id}
        className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-heading md:text-[2.75rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-[1.7] text-body md:text-lg">{description}</p>
      )}
    </div>
  );
};

export default TitleHeader;
