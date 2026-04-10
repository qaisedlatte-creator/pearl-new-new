import GroupCard from "@/components/GroupCard";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TradeRouteMap from "@/components/TradeRouteMap";
import { groupEntities } from "@/lib/constants";

export const metadata = {
  title: "Group",
};

export default function GroupPage() {
  return (
    <>
      <PageHero
        eyebrow="The Pearl Imperial Group"
        title="Three interconnected entities serving one trade ecosystem."
        description="Pearl Imperial Group connects UAE, Kuwait, and India operations to support procurement, trade expansion, and regional distribution across global commodity markets."
      />

      <section className="section-space bg-white">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Group Overview"
            title="A connected operating structure across the UAE, Kuwait, and India."
            description="The group brings together a Dubai trade hub, a Kuwait growth entity, and an India sourcing base to support more responsive commodity movement across the region."
          />

          <div className="mt-16 grid gap-6 xl:grid-cols-3">
            {groupEntities.map((entity) => (
              <GroupCard key={entity.name} entity={entity} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-mist">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Trade Route"
              title="India to UAE to Kuwait, with each entity serving a clear role."
              description="India supports sourcing and origin-side operations, Dubai acts as the regional trade and distribution hub, and Kuwait extends the group’s GCC market footprint."
            />
          </Reveal>
          <Reveal delay={0.05}>
            <TradeRouteMap />
          </Reveal>
        </div>
      </section>
    </>
  );
}
