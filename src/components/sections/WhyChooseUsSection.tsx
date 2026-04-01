"use client";

import { motion } from "framer-motion";
import { Compass, Flame, MapPin, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { featureItems } from "@/lib/siteData";
import { SectionHeading } from "@/components/sections/SectionHeading";

const iconMap = {
  compass: Compass,
  flame: Flame,
  users: Users,
  "map-pin": MapPin,
};

export function WhyChooseUsSection() {
  return (
    <section id="pengalaman" className="bg-[#F8F9FA] py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-3 sm:px-4">
        <SectionHeading 
          title="Mengapa Memilih BrastagiView" 
          description="Destinasi adventure sejati di Brastagi dengan keunikan alam vulkanik, petualangan mendebarkan, dan kekayaan budaya Karo yang menginspirasi."
        />

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featureItems.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Card className="h-full rounded-xl border border-green-100 bg-white p-0 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-4 sm:p-6">
                    <span className="mx-auto mb-3 sm:mb-4 inline-flex size-12 sm:size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-5 sm:size-6" />
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-[#1A1A1A]">{feature.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#6B7280]">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
