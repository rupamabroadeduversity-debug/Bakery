"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/common/Button";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const [particles, setParticles] = useState([]);

  // Generate flour particles on mount
  useEffect(() => {
    const tempParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      width: Math.random() * 6 + 3,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 10 + 12,
    }));
    setParticles(tempParticles);
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home-hero"
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-espresso flex items-center justify-center"
    >
      {/* Cinematic Hero Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-45 pointer-events-none"
      >
        <source src="/videos/hero-bakery.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark warm chocolate gradient overlay for maximum readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-espresso/45 via-espresso/90 to-espresso z-10" />

      {/* Subtle Warm Accent Backlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-caramel/10 blur-[150px] rounded-full pointer-events-none z-10" />

      {/* Animated Flour Particles Canvas */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="flour-particle"
            style={{
              width: `${p.width}px`,
              height: `${p.width}px`,
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              bottom: "-20px",
            }}
          />
        ))}
      </div>

      {/* Hero Headings Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 mt-16">
        {/* Editorial Sub-Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="h-[1px] w-6 bg-butter/45" />
          <span className="accent-handwritten text-xl sm:text-2xl text-butter tracking-wider">
            Established Heritage
          </span>
          <span className="h-[1px] w-6 bg-butter/45" />
        </motion.div>

        {/* Dynamic Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="heading-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-wide text-cream leading-[1.1] mb-6"
        >
          Freshly Baked Moments, <br />
          <span className="italic text-butter font-serif font-light">Crafted With Love</span>
        </motion.h1>

        {/* Elegant Supporting Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-sans text-xs sm:text-sm md:text-base text-cream max-w-2xl mx-auto font-light leading-relaxed tracking-wide mb-10 sm:mb-12"
        >
          Artisan pastries, handcrafted slow-fermented breads, custom celebration cakes, and premium bakery experiences made fresh inside stone ovens every morning.
        </motion.p>

        {/* Primary & Secondary Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6"
        >
          <Button href="/menu" variant="gold" className="w-full sm:w-auto">
            Explore Menu
          </Button>
          <Button
            href="/custom-orders"
            variant="primary"
            className="w-full sm:w-auto bg-espresso/85 border-espresso/85 text-cream hover:border-cream"
          >
            Order Custom Cake
          </Button>
        </motion.div>
      </div>

      {/* Scroll Down Anchor */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-cream/60 hover:text-cream transition-colors duration-300 group cursor-pointer"
      >
        <span className="font-sans text-[8px] tracking-[0.3em] uppercase">Scroll down</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce group-hover:translate-y-1 transition-transform duration-300" />
      </motion.button>
    </section>
  );
}
