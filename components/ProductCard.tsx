"use client";

import { motion } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { productCategories } from "@/lib/constants";

type Product = (typeof productCategories)[number];

type ProductCardProps = {
  product: Product;
  compact?: boolean;
};

export default function ProductCard({
  product,
  compact = false,
}: ProductCardProps) {
  if (compact) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="group overflow-hidden rounded-[28px] border border-white/10 bg-navy text-white shadow-panel transition hover:-translate-y-1 hover:border-gold/60"
      >
        <div className="relative h-60 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
        <div className="space-y-4 p-6">
          <h3 className="font-heading text-2xl text-pearl-white">
            {product.name}
          </h3>
          <p className="text-sm leading-7 text-white/72">{product.teaser}</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm tracking-[0.14em] text-gold transition hover:gap-3"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75 }}
      className="overflow-hidden rounded-[32px] border border-navy/8 bg-white shadow-panel"
    >
      <div className="grid lg:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[320px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Category</p>
              <h2 className="mt-3 font-heading text-4xl text-navy">
                {product.name}
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-charcoal/88">
              {product.description}
            </p>

            <ul className="grid gap-3 text-sm text-charcoal/88 sm:grid-cols-2">
              {product.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-pearl-white px-4 py-3"
                >
                  <span className="h-1.5 w-6 bg-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-charcoal/48">
                Origin Regions
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.origins.map((origin) => (
                  <span
                    key={origin}
                    className="rounded-full border border-teal/20 bg-teal/8 px-4 py-2 text-sm text-teal"
                  >
                    {origin}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link href="/contact" className="btn-primary inline-flex w-fit items-center gap-2">
            Request Quote <MoveRight size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
