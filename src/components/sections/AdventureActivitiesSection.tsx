"use client";

import { motion } from "framer-motion";
import { Binoculars, Camera, Mountain, Utensils } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { adventureActivities } from "@/lib/siteData";
import { SectionHeading } from "@/components/sections/SectionHeading";

const iconMap = {
  hiking: Mountain,
  photography: Camera,
  culture: Binoculars,
  culinary: Utensils,
};

export function AdventureActivitiesSection() {
  return (
    <section className="bg-gradient-to-b from-[#1B4332]/5 to-white py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-3 sm:px-4">
        <SectionHeading
          title="Jenis-Jenis Petualangan"
          description="Pilih pengalaman adventure yang sesuai dengan minat dan level Anda di Brastagi"
        />

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {adventureActivities.map((activity, index) => {
            const Icon = iconMap[activity.icon];
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Card className="h-full rounded-2xl border border-green-100 bg-white p-0 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                  <CardContent className="p-6 sm:p-7 space-y-4">
                    <div 
                      className="inline-flex size-14 sm:size-16 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: activity.color }}
                    >
                      <Icon className="size-7 sm:size-8" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#1A1A1A]">{activity.title}</h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#6B7280]">{activity.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {activity.highlights?.map((highlight, idx) => (
                          <span 
                            key={idx}
                            className="inline-block text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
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
