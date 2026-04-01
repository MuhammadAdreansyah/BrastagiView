"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { featuredDestinations } from "@/lib/siteData";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function FeaturedDestinationsSection() {
  return (
    <section id="destinasi" className="bg-pattern-dots-green py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-3 sm:px-4">
        <SectionHeading
          title="Destinasi Unggulan"
          description="Setiap sudut Brastagi menyimpan keindahan yang tak terlupakan"
        />

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
            >
              <Card className="overflow-hidden rounded-xl border border-green-100 bg-white p-0 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <Badge className="absolute left-3 top-3 rounded-full bg-primary px-3 text-white text-xs sm:text-sm">
                    {item.badge}
                  </Badge>
                </div>
                <CardContent className="space-y-2 sm:space-y-3 p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-semibold text-[#1A1A1A]">{item.name}</h3>
                  <p className="line-clamp-2 text-xs sm:text-sm text-[#6B7280]">{item.description}</p>
                  <a
                    href="#"
                    className="inline-flex text-xs sm:text-sm font-medium text-primary hover:text-[#1B4332]"
                  >
                    Lihat Detail -&gt;
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
