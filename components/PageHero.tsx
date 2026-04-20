type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="border-b border-line bg-white">
      <div className="section-shell section-space">
        <div className="max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-[56px] leading-[0.96] text-navy sm:text-[72px] lg:text-[88px]">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-[18px] leading-[1.75] text-charcoal/74">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
