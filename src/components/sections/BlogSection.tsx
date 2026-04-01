"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { blogPosts } from "@/lib/siteData";

export function BlogSection() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-3 sm:px-4">
        <SectionHeading 
          title="Cerita & Tips Wisata" 
          description="Inspirasi petualangan, panduan praktis, dan cerita nyata dari para traveler yang telah menjelajahi keajaiban Brastagi."
        />

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
            >
              <Card className="overflow-hidden rounded-xl border border-green-100 bg-white p-0 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="space-y-3 p-4 sm:p-5">
                  <Badge className="rounded-full bg-primary/10 text-primary text-xs">
                    {post.category}
                  </Badge>
                  <h3 className="line-clamp-2 text-base sm:text-lg font-semibold text-[#1A1A1A]">
                    {post.title}
                  </h3>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 text-xs sm:text-sm text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <Image
                        src={post.avatar}
                        alt={post.author}
                        width={28}
                        height={28}
                        className="rounded-full"
                      />
                      <span>{post.author}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Clock3 className="size-3 sm:size-4" />
                      {post.readTime}
                    </span>
                  </div>
                  <a className="inline-flex text-xs sm:text-sm font-medium text-primary hover:text-[#1B4332]" href="#">
                    Baca Selengkapnya -&gt;
                  </a>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
