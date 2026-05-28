"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/common/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[activeIndex];

  return (
    <section className="py-24 sm:py-32 bg-cream overflow-hidden border-b border-caramel/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <SectionHeading
          label="The Word of Mouth"
          title="Loved By Critics & Guests"
          subtitle="From local sourdough loyalists to Michelin critics and celebration cake clients, we measure our success by the smiles we bake."
        />

        {/* Sliding Card Frame */}
        <div className="relative min-h-[300px] flex flex-col items-center justify-center p-6 sm:p-12 rounded-3xl border border-caramel/15 bg-caramel-gradient shadow-[0_20px_50px_rgba(197,139,84,0.03)]">
          <Quote className="absolute top-6 left-6 w-12 h-12 text-caramel/15 rotate-180 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center max-w-2xl"
            >
              {/* Star Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <span key={i} className="text-gold text-lg">★</span>
                ))}
              </div>

              {/* Review Text */}
              <p className="heading-serif text-lg sm:text-xl md:text-2xl text-espresso font-light italic leading-relaxed mb-8">
                "{current.comment}"
              </p>

              {/* User Details */}
              <div className="flex flex-col items-center">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover border border-caramel/25 shadow-md mb-3"
                />
                <span className="font-sans text-xs uppercase tracking-widest text-espresso font-bold">
                  {current.name}
                </span>
                <span className="font-sans text-[10px] text-chocolate/65 uppercase tracking-wider mt-0.5">
                  {current.role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Control Paddles */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full border border-caramel/15 bg-cream/70 text-caramel hover:bg-caramel hover:text-cream hover:border-caramel transition-all duration-300"
              aria-label="Previous Testimonial"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-sans text-[10px] tracking-widest text-chocolate/50 uppercase">
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full border border-caramel/15 bg-cream/70 text-caramel hover:bg-caramel hover:text-cream hover:border-caramel transition-all duration-300"
              aria-label="Next Testimonial"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
