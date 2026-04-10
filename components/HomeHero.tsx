"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { company } from "@/lib/constants";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomeHero() {
  return (
    <section className="min-h-[100svh] border-b border-line bg-white">
      <div className="section-shell flex min-h-[100svh] items-center py-32">
        <div className="grid w-full gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex max-w-4xl flex-col justify-center"
          >
            <motion.p variants={item} className="eyebrow">
              Dubai-based B2B Commodity Trading
            </motion.p>
            <motion.h1
              variants={item}
              className="mt-6 max-w-4xl text-[64px] leading-[0.95] text-navy sm:text-[80px] lg:text-[92px]"
            >
              Bridging Markets. Delivering Excellence.
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-8 max-w-2xl text-[18px] leading-[1.75] text-charcoal/74"
            >
              Premium food commodity trading across the Middle East and India,
              built on trust, quality, and lasting partnerships.
            </motion.p>
            <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/products" className="btn-primary">
                Explore Products
              </Link>
              <Link href="/contact" className="btn-secondary">
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>

          <motion.aside
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col justify-end"
          >
            <motion.div variants={item} className="site-card p-8 lg:p-10">
              <div className="space-y-8">
                <div className="border-l border-royal-blue pl-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-charcoal/44">
                    Corridor
                  </p>
                  <p className="mt-3 text-[32px] leading-none text-navy">
                    Middle East to India
                  </p>
                </div>
                <div className="border-l border-royal-blue/30 pl-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-charcoal/44">
                    Focus
                  </p>
                  <p className="mt-3 text-[32px] leading-none text-navy">
                    Food commodities for long-term B2B trade
                  </p>
                </div>
                <div className="border-t border-line pt-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-charcoal/44">
                    Headquarters
                  </p>
                  <p className="mt-4 text-sm leading-7 text-charcoal/70">
                    {company.fullAddress}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-charcoal/46"
            >
              <span>Scroll</span>
              <ArrowDownRight size={16} className="text-royal-blue" />
            </motion.div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
