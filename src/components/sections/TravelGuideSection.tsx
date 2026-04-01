"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { travelGuides } from "@/lib/siteData";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function TravelGuideSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white via-[#F8F9FA] to-white">
      <div className="container mx-auto px-3 sm:px-4">
        <SectionHeading
          title="Panduan Perjalanan"
          description="Informasi lengkap untuk mempersiapkan adventure Anda ke Brastagi dengan sempurna"
        />

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {travelGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
            >
              <Card className="overflow-hidden rounded-2xl border border-green-100 bg-white p-0 shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#1B4332] to-[#40916C]">
                  {guide.image && (
                    <Image
                      src={guide.image}
                      alt={guide.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/80 to-transparent" />
                </div>
                <CardContent className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#1A1A1A]">{guide.title}</h3>
                    <p className="mt-2 text-sm text-[#6B7280]">{guide.description}</p>
                  </div>
                  
                  <div className="space-y-2 flex-1">
                    {guide.points?.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="size-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-[#6B7280]">{point}</p>
                      </div>
                    ))}
                  </div>

                  <time className="text-xs text-[#9CA3AF] font-medium mt-4">
                    {guide.readTime}
                  </time>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
