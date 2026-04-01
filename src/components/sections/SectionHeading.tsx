"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className={centered ? "text-center" : "text-left"}
    >
      {eyebrow ? (
        <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase block mb-2">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mt-2">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-3 max-w-2xl text-xs sm:text-sm md:text-base text-[#6B7280] px-2">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
