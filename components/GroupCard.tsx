"use client";

import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";

type GroupCardProps = {
  entity: {
    name: string;
    location: string;
    founded: string;
    registered?: string;
    focus: string;
    address: string;
  };
};

export default function GroupCard({ entity }: GroupCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="rounded-[28px] border border-navy/10 bg-white p-8 shadow-panel"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Entity</p>
          <h2 className="mt-3 font-heading text-3xl text-navy">{entity.name}</h2>
        </div>
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
          <Building2 size={20} />
        </div>
      </div>

      <div className="mt-8 grid gap-4 text-sm leading-7 text-charcoal/86">
        <div className="rounded-2xl bg-pearl-white px-5 py-4">
          <p className="text-xs uppercase tracking-[0.22em] text-charcoal/50">
            Location
          </p>
          <p className="mt-2 flex items-center gap-2 text-base text-navy">
            <MapPin size={16} className="text-teal" />
            {entity.location}
          </p>
        </div>
        <div className="rounded-2xl bg-beige/60 px-5 py-4">
          <p>
            <span className="font-semibold text-navy">Founded:</span> {entity.founded}
          </p>
          {entity.registered ? (
            <p>
              <span className="font-semibold text-navy">Registered:</span>{" "}
              {entity.registered}
            </p>
          ) : null}
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-charcoal/50">
            Focus
          </p>
          <p className="mt-2 text-base">{entity.focus}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-charcoal/50">
            Address
          </p>
          <p className="mt-2 text-base">{entity.address}</p>
        </div>
      </div>
    </motion.article>
  );
}
