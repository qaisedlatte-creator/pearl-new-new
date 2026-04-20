"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type StatItem = {
  value?: number;
  suffix?: string;
  label: string;
  textValue?: string;
};

type StatBarProps = {
  items: StatItem[];
};

function Counter({
  value = 0,
  suffix = "",
  active,
}: {
  value?: number;
  suffix?: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frame = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.round(value * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <span className="font-heading text-4xl text-navy sm:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export default function StatBar({ items }: StatBarProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-ui border border-line bg-white lg:grid lg:grid-cols-4"
    >
      {items.map((item, index) => (
        <motion.div
          key={`${item.label}-${index}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: index * 0.05 }}
          className="border-b border-line px-6 py-10 text-center last:border-b-0 lg:border-b-0 lg:border-r last:lg:border-r-0"
        >
          {typeof item.value === "number" ? (
            <Counter active={inView} value={item.value} suffix={item.suffix} />
          ) : (
            <span className="font-heading text-3xl text-navy sm:text-4xl">
              {item.textValue}
            </span>
          )}
          <p className="mt-4 text-sm uppercase tracking-[0.22em] text-charcoal/56">
            {item.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
