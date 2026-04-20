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
        transition={{ duration: 0.45 }}
        className="site-card group overflow-hidden"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-mist">
          <Image
            src={product.image}
            alt={product.name}
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex min-h-[208px] flex-col justify-between p-6">
          <div>
            <h3 className="text-[32px] leading-none text-navy">{product.name}</h3>
            <p className="mt-4 text-sm leading-7 text-charcoal/72">{product.teaser}</p>
          </div>
          <Link href="/products" className="text-link mt-6">
            View details <ArrowRight size={16} />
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
      transition={{ duration: 0.45 }}
      className="site-card overflow-hidden"
    >
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[4/3] bg-mist lg:aspect-auto lg:min-h-[520px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            quality={90}
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-10 p-8 md:p-10 lg:p-12">
          <div className="space-y-8">
            <div>
              <p className="eyebrow">Category</p>
              <h2 className="mt-4 text-4xl text-navy sm:text-5xl">{product.name}</h2>
            </div>
            <p className="body-copy max-w-xl">{product.description}</p>

            <ul className="grid gap-3 text-sm text-charcoal/82 sm:grid-cols-2">
              {product.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-ui border border-line bg-mist px-4 py-3"
                >
                  <span className="h-1.5 w-6 bg-royal-blue" />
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
                    className="rounded-ui border border-line px-4 py-2 text-sm text-charcoal/72"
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
