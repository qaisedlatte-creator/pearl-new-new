"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, navItems } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const transparent = pathname === "/" && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "border-b border-line/80 bg-white/92 shadow-panel backdrop-blur-xl"
      }`}
    >
      <div className="section-shell flex items-center justify-between py-6">
        <Link href="/" className="flex flex-col">
          <span className="font-heading text-[30px] leading-none tracking-[-0.03em] text-navy">
            Pearl Imperial
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.28em] text-charcoal/46">
            General Trading LLC
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "nav-link-active text-navy" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn-primary">
            Contact
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-ui border border-line text-navy md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-white md:hidden"
          >
            <div className="section-shell flex min-h-screen flex-col justify-between py-6">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex flex-col">
                  <span className="font-heading text-[30px] leading-none tracking-[-0.03em] text-navy">
                    Pearl Imperial
                  </span>
                  <span className="mt-1 text-[10px] uppercase tracking-[0.28em] text-charcoal/46">
                    General Trading LLC
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-ui border border-line text-navy"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-6">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-line py-4 text-[32px] font-heading leading-none tracking-[-0.03em] ${
                      active
                        ? "text-royal-blue"
                        : "text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              </div>

              <div className="space-y-4 border-t border-line pt-8">
                <p className="text-sm leading-7 text-charcoal/66">{company.tagline}</p>
              <a
                href={`tel:${company.phones[0]}`}
                  className="btn-primary w-full"
              >
                Call Now
              </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
