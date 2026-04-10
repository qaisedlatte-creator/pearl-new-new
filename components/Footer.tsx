import { Instagram, Linkedin, PhoneCall } from "lucide-react";
import Link from "next/link";
import { company, navItems } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:px-12">
        <div className="space-y-5">
          <div>
            <p className="font-heading text-3xl text-gold">{company.shortName}</p>
            <p className="mt-2 max-w-md text-sm leading-7 text-white/72">
              Bridging markets with premium food commodity trade rooted in
              ethical sourcing, quality consistency, and long-term B2B trust.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={company.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-gold/60 hover:text-gold"
              aria-label="Pearl Imperial Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={company.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-gold/60 hover:text-gold"
              aria-label="Founder LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-white/50">
            Navigate
          </p>
          <div className="mt-5 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/75 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-white/50">
            Contact
          </p>
          <div className="mt-5 space-y-3">
            {company.displayPhones.map((phone, index) => (
              <a
                key={phone}
                href={`tel:${company.phones[index]}`}
                className="flex items-center gap-3 text-sm text-white/75 transition hover:text-white"
              >
                <PhoneCall size={16} className="text-gold" />
                <span>{phone}</span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/58">{company.fullAddress}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs tracking-[0.14em] text-white/45 sm:px-8 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <p>Copyright 2024 Pearl Imperial General Trading LLC.</p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
