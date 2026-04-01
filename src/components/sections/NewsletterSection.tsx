"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteImages } from "@/lib/assets";

export function NewsletterSection() {
  return (
    <section className="relative isolate overflow-hidden py-12 sm:py-16 md:py-20">
      <Image
        src={siteImages.newsletter.banner}
        alt="Hutan hijau Brastagi"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#1B4332]/85" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 container mx-auto px-3 sm:px-4 text-center"
      >
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Tetap Terhubung dengan Alam Brastagi
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-xs sm:text-sm md:text-base text-white/80 px-2">
          Dapatkan info destinasi terbaru, promo tour, dan tips wisata
        </p>

        <form className="mx-auto mt-6 sm:mt-8 flex max-w-2xl flex-col gap-2 sm:gap-3 sm:flex-row">
          <Input
            type="email"
            placeholder="Masukkan email Anda"
            className="h-10 sm:h-12 rounded-full border-white/30 bg-white/90 px-4 sm:px-5 text-xs sm:text-sm text-[#1A1A1A]"
          />
          <Button
            type="submit"
            className="h-10 sm:h-12 rounded-full bg-[#52B788] px-6 sm:px-7 text-xs sm:text-sm text-[#1B4332] hover:scale-[1.03] hover:bg-[#95D5B2] transition-all duration-200 whitespace-nowrap"
          >
            Subscribe
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
