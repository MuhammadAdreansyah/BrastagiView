"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { siteImages } from "@/lib/assets";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src={siteImages.hero.main}
        alt="Lanskap Brastagi"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/85 via-[#1B4332]/45 to-[#1B4332]/25" />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0, y: 24 },
          show: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.15, duration: 0.7 },
          },
        }}
        className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center"
      >
        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
        >
          Jelajahi Keindahan Brastagi
        </motion.h1>
        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="mt-6 sm:mt-8 max-w-3xl text-base sm:text-lg md:text-xl text-white/90"
        >
          Temukan destinasi wisata alam terbaik di dataran tinggi Karo
        </motion.p>
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <Button className="h-12 sm:h-14 rounded-full bg-primary px-8 sm:px-12 text-base sm:text-lg text-white hover:scale-[1.03] hover:bg-[#1B4332] transition-all duration-200 font-semibold shadow-lg shadow-primary/40">
            Mulai Petualangan
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
