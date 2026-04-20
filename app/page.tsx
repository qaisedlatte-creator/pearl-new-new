import { ArrowRight, ClipboardCheck, Globe2, Ship } from "lucide-react";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StatBar from "@/components/StatBar";
import { productCategories, services, statItems } from "@/lib/constants";

const serviceIcons = [ClipboardCheck, Ship, Globe2];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="section-space bg-white">
        <div className="section-shell">
          <SectionHeading
            eyebrow="What We Do"
            title="Trade services shaped for clarity, continuity, and dependable execution."
            description="Pearl Imperial supports procurement, import and export, and regional distribution with a disciplined approach to sourcing and partner relationships."
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <Reveal key={service.title} delay={index * 0.05}>
                  <article className="site-card h-full p-8">
                    <Icon size={22} className="text-royal-blue" />
                    <h3 className="mt-8 text-[32px] leading-none text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-5 text-sm leading-7 text-charcoal/72">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-mist">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Products"
            title="A focused product range for buyers who value repeatable quality."
            description="The portfolio is built around core food commodities with strong B2B demand across the Middle East and India."
            align="between"
            action={
              <Link href="/products" className="text-link">
                View all categories <ArrowRight size={16} />
              </Link>
            }
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {productCategories.map((product) => (
              <ProductCard key={product.slug} product={product} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why Pearl Imperial"
            title="A business built on trusted supply and measured growth."
            description="Every relationship is anchored in corridor knowledge, product consistency, and a long-term view of B2B trade."
          />
          <div className="mt-16">
            <StatBar items={statItems} />
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="section-shell">
          <Reveal className="site-card grid gap-8 border-l-4 border-l-royal-blue p-8 md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">Partnerships</p>
              <h2 className="section-title max-w-2xl">
                Looking for a reliable commodity trading partner?
              </h2>
              <p className="body-copy mt-6 max-w-2xl">
                Pearl Imperial works with businesses that value structure,
                responsiveness, and dependable product movement across the
                Middle East and India corridor.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <Link href="/contact" className="btn-primary">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
