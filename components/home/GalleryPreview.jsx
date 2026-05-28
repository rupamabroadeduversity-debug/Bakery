"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { ArrowRight, Eye } from "lucide-react";

export default function GalleryPreview() {
  const previewItems = [
    {
      id: 1,
      title: "Croissant preparation by Hand",
      category: "Pastry",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=500",
      size: "col-span-12 sm:col-span-6 lg:col-span-3 aspect-[4/3] sm:aspect-square",
    },
    {
      id: 2,
      title: "Artisan Sourdough cooling",
      category: "Bread",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=500",
      size: "col-span-12 sm:col-span-6 lg:col-span-3 aspect-[4/3] sm:aspect-[3/4] lg:translate-y-8",
    },
    {
      id: 3,
      title: "Valrhona Mirror Glaze Wedding Cake",
      category: "Custom",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=500",
      size: "col-span-12 sm:col-span-6 lg:col-span-3 aspect-[4/3] sm:aspect-square",
    },
    {
      id: 4,
      title: "Traditional lemon tarts assembly",
      category: "Pastry",
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=500",
      size: "col-span-12 sm:col-span-6 lg:col-span-3 aspect-[4/3] sm:aspect-[3/4] lg:translate-y-8",
    },
  ];

  return (
    <section className="pt-14 pb-8 sm:pt-20 sm:pb-10 bg-beige/25 overflow-hidden border-b border-caramel/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionHeading
          label="Visual Craft"
          title="Inside the Bakehouse Studio"
          subtitle="A glimpse into the daily artistry of our kitchen. We measure hydration, structure temperature, and paint custom glazes to achieve edible art."
        />

        {/* Collage grid */}
        <div className="grid grid-cols-12 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-10">
          {previewItems.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              key={item.id}
              className={`${item.size} group relative overflow-hidden rounded-3xl border border-caramel/10 bg-cream shadow-[0_15px_30px_rgba(30,16,10,0.02)]`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Hover Dark Overlay */}
              <div className="absolute inset-0 bg-espresso/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="p-3 bg-cream/15 backdrop-blur-sm rounded-full w-fit mb-3 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  <Eye className="w-4 h-4 text-cream" />
                </div>
                <span className="font-sans text-[9px] tracking-widest uppercase text-butter font-semibold mb-1">
                  {item.category}
                </span>
                <h4 className="heading-serif text-base text-cream font-light leading-snug">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA Footer Button */}
        <div className="text-center mt-2">
          <Button href="/gallery" variant="secondary" className="group">
            <span>View Full Boutique Gallery</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 text-caramel group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>

      </div>
    </section>
  );
}
