"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/common/Button";
import { Timer, ArrowRight, ShieldCheck, Heart } from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="relative py-24 sm:py-32 bg-espresso text-cream overflow-hidden border-b border-caramel/10">
      {/* Decorative Blur Backlights */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-caramel/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-butter/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Editorial Story Details - Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="accent-handwritten text-2xl sm:text-3xl text-butter mb-2 block">
              The French Heritage
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-cream leading-tight mb-6">
              Born From a Passion for <span className="italic font-serif">Lamination</span> & Stone Ovens
            </h2>
            <p className="font-sans text-xs sm:text-sm text-cream/70 font-light leading-relaxed mb-6">
              Founded in San Francisco by third-generation French baker Marc-Antoine Moreau, L'Étoile brings Parisian culinary excellence to California. We discard shortcuts, utilizing only a 50-year-old sourdough culture and slow, cold fermentation to build unrivaled crusts and depth of flavor.
            </p>
            <p className="font-sans text-xs sm:text-sm text-cream/70 font-light leading-relaxed mb-8">
              Every croissant takes three full days to craft, aligning precise room temperatures with lamination layers to ensure that every single bite melts.
            </p>
            
            {/* Quick Metrics Stack */}
            <div className="grid grid-cols-3 gap-6 border-y border-cream/10 py-6 mb-8 text-center sm:text-left">
              <div>
                <span className="heading-serif text-2xl sm:text-3xl font-light text-butter">72h</span>
                <p className="font-sans text-[9px] tracking-widest text-cream/45 uppercase mt-1">Slow Fermentation</p>
              </div>
              <div>
                <span className="heading-serif text-2xl sm:text-3xl font-light text-butter">81</span>
                <p className="font-sans text-[9px] tracking-widest text-cream/45 uppercase mt-1">Croissant Layers</p>
              </div>
              <div>
                <span className="heading-serif text-2xl sm:text-3xl font-light text-butter">50y</span>
                <p className="font-sans text-[9px] tracking-widest text-cream/45 uppercase mt-1">Wild Starter Age</p>
              </div>
            </div>

            <Button href="/about" variant="gold" className="w-full sm:w-auto">
              <span>Read Our Full Story</span>
            </Button>
          </div>

          {/* Interactive Parallax Images - Right Column */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 relative min-h-[450px] sm:min-h-[550px]">
            {/* Background geometric frame lines */}
            <div className="absolute inset-0 border border-cream/5 rounded-3xl m-8 pointer-events-none" />
            
            {/* Image 1: Main Baker Image (High depth, right side) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="col-span-8 col-start-5 aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.4)] z-10 border border-cream/10"
            >
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600"
                alt="Chef Marc-Antoine Moreau shaping bread dough"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Image 2: Stone Oven / Sourdough (Offsets left and lower, creates depth) */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.25, ease: [0.215, 0.61, 0.355, 1] }}
              className="col-span-6 col-start-1 absolute top-28 sm:top-36 aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.35)] z-20 border border-cream/10"
            >
              <img
                src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=500"
                alt="Baking fresh levain bread in stone ovens"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Editorial Quote Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
              className="absolute -bottom-6 right-6 z-30 p-5 rounded-2xl glass-dark border border-caramel/10 max-w-[220px]"
            >
              <span className="text-caramel font-sans text-[8px] tracking-[0.2em] uppercase font-bold mb-1.5 block">
                Chef's Commitment
              </span>
              <p className="font-sans text-[10px] text-cream/80 italic font-light leading-relaxed">
                "We never hurry the dough. The wild yeast dictates the speed, creating that signature custody texture you can't fake."
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
