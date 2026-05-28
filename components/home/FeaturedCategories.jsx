"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/common/SectionHeading";
import { ArrowRight } from "lucide-react";

export default function FeaturedCategories() {
  const displayCategories = [
    {
      id: "croissants",
      name: "Flaky Croissants",
      description: "81 micro-layers of pure laminated butter, slowly proofed for three days.",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600",
      size: "md:col-span-6 lg:col-span-7",
    },
    {
      id: "cakes",
      name: "Celebration Cakes",
      description: "Premium single-origin chocolate tiers, organic fruit purées, and customized details.",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600",
      size: "md:col-span-6 lg:col-span-5",
    },
    {
      id: "breads",
      name: "Ancient Breads",
      description: "Wild sourdough starters raised on stone decks, featuring perfect crunchy blisters.",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600",
      size: "md:col-span-6 lg:col-span-5",
    },
    {
      id: "pastries",
      name: "Boutique Pastries",
      description: "Contemporary tarts, velvety macarons, and citrus components rolled fresh daily.",
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600",
      size: "md:col-span-6 lg:col-span-7",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-beige/30 border-b border-caramel/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionHeading
          label="The Fine Selection"
          title="Curated Baking Categories"
          subtitle="Explore our sensory ranges, from the iconic layered French laminations to dark, hand-kneaded ancient grains and customized event tiers."
        />

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {displayCategories.map((cat, idx) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                key={cat.id}
                className={`${cat.size} group relative h-[280px] sm:h-[350px] rounded-3xl overflow-hidden border border-caramel/10 bg-cream shadow-[0_15px_35px_rgba(30,16,10,0.02)]`}
              >
                {/* Background Image Zoom */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  {/* Rich Warm Contrast Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                {/* Card Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 z-10 text-cream">
                  <span className="accent-handwritten text-butter text-xl sm:text-2xl mb-1 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    Artisan Bakeries
                  </span>
                  
                  <h3 className="heading-serif text-xl sm:text-2xl font-light tracking-wider uppercase mb-2">
                    {cat.name}
                  </h3>
                  
                  <p className="font-sans text-[11px] sm:text-xs text-cream/70 font-light max-w-sm leading-relaxed mb-4 opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all duration-500 overflow-hidden">
                    {cat.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-cream/15 pt-4 mt-1">
                    <Link
                      href={`/menu?category=${cat.id}`}
                      className="flex items-center gap-2 group/btn"
                    >
                      <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-butter group-hover/btn:text-cream transition-colors duration-300">
                        View Selection
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-butter group-hover/btn:translate-x-1 group-hover/btn:text-cream transition-all duration-300" />
                    </Link>
                    <span className="font-sans text-[9px] tracking-widest uppercase text-cream/45">
                      Batch baked fresh
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
