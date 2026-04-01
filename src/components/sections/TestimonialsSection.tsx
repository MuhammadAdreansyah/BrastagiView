"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { testimonials } from "@/lib/siteData";

export function TestimonialsSection() {
  return (
    <section className="bg-pattern-dots-green py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-3 sm:px-4">
        <SectionHeading
          title="Kata Mereka"
          description="Pengalaman nyata dari wisatawan BrastagiView"
        />

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
            >
              <Card className="h-full rounded-xl border border-green-100 bg-white p-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-3 sm:size-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm italic text-[#6B7280]">&quot;{item.quote}&quot;</p>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={42}
                      height={42}
                      className="rounded-full"  
                    />
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[#1A1A1A]">{item.name}</p>
                      <p className="text-xs sm:text-sm text-[#6B7280]">{item.city}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
