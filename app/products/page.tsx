import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { productCategories } from "@/lib/constants";

export const metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Product Range"
        title="Premium, ethically sourced commodities for global trade."
        description="Pearl Imperial supplies carefully selected nuts, dry fruits, spices, rice, and coffee backed by sourcing discipline and dependable distribution across priority B2B markets."
      />

      <section className="section-space bg-white">
        <div className="section-shell space-y-8">
          {productCategories.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="section-space bg-mist">
        <div className="section-shell">
          <Reveal className="site-card p-8 md:p-12">
            <SectionHeading
              eyebrow="Sourcing Standards"
              title="Reliable procurement without inflated claims."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <p className="body-copy">
                Pearl Imperial focuses on ethical procurement relationships,
                clear product expectations, and practical quality checks before
                products move through the trade chain.
              </p>
              <p className="body-copy">
                Supply planning is built around consistency, dependable
                fulfilment, and strong coordination between sourcing locations
                and destination markets.
              </p>
              <p className="body-copy">
                The result is a disciplined sourcing approach for businesses
                that need premium food commodities delivered with confidence.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
