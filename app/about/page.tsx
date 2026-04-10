import { BadgeCheck, Handshake, Leaf, Linkedin, TrendingUp } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { aboutTimeline, company, values } from "@/lib/constants";

const valueIcons = [Leaf, BadgeCheck, Handshake, TrendingUp];

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Pearl Imperial"
        title="Rooted in trade discipline, built for modern B2B alliances."
        description="Founded in November 2020, Pearl Imperial General Trading LLC was established to connect premium food sourcing with dependable distribution across the Middle East and India."
      />

      <section className="section-space bg-white">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <article className="site-card p-8 md:p-10">
              <p className="eyebrow">Founder</p>
              <h2 className="mt-4 text-[40px] leading-none text-navy">{company.founder.name}</h2>
              <p className="mt-4 text-sm uppercase tracking-[0.16em] text-charcoal/54">
                {company.founder.title}
              </p>
              <p className="mt-8 rounded-ui border border-line bg-mist px-6 py-5 text-sm leading-7 text-charcoal/76">
                {company.founder.education}
              </p>
              <p className="body-copy mt-8">{company.founder.bio}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {company.founder.skills.map((skill) => (
                  <span key={skill} className="rounded-ui border border-line px-4 py-2 text-sm text-charcoal/72">
                    {skill}
                  </span>
                ))}
              </div>
              <Link
                href={company.founder.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="text-link mt-8"
              >
                <Linkedin size={16} /> View LinkedIn
              </Link>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="site-card p-8 md:p-10">
              <p className="eyebrow">Company Story</p>
              <h2 className="mt-4 text-[40px] leading-none text-navy">
                Built to bridge sourcing and scale.
              </h2>
              <p className="body-copy mt-8">{company.overview}</p>
              <p className="body-copy mt-6">
                The company serves the Middle East and India trade corridor
                with a product portfolio centered on nuts, dry fruits, spices,
                rice, and coffee, while maintaining a clear emphasis on trust,
                quality, and consistent execution.
              </p>
              <div className="mt-8 border-l-2 border-royal-blue pl-5">
                <p className="text-sm leading-7 text-charcoal/70">{company.mission}</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-mist">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Timeline"
            title="The Pearl Imperial journey across India, Dubai, and Kuwait."
          />
          <div className="mt-16 space-y-4">
            {aboutTimeline.map((item, index) => (
              <Reveal key={item.date} delay={index * 0.04}>
                <article className="grid gap-4 border-b border-line py-6 md:grid-cols-[160px_1fr]">
                  <p className="text-sm uppercase tracking-[0.24em] text-royal-blue">{item.date}</p>
                  <p className="text-[20px] leading-8 text-navy">{item.title}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Values"
            title="Principles that shape every trade relationship."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value, index) => {
              const Icon = valueIcons[index];
              return (
                <Reveal key={value.title} delay={index * 0.05}>
                  <article className="site-card h-full p-8">
                    <Icon size={22} className="text-royal-blue" />
                    <h3 className="mt-8 text-[32px] leading-none text-navy">{value.title}</h3>
                    <p className="mt-5 text-sm leading-7 text-charcoal/72">
                      {value.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
