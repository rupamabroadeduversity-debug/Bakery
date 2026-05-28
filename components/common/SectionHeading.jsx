"use client";

import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "center", // center, left
  className = "",
  light = false,
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  const alignmentClasses = align === "center" ? "text-center mx-auto" : "text-left";
  const labelColor = light ? "text-butter" : "text-caramel";
  const titleColor = light ? "text-cream" : "text-espresso";
  const subtitleColor = light ? "text-cream/70" : "text-chocolate/80";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`max-w-3xl ${alignmentClasses} ${className} mb-12 sm:mb-16`}
    >
      {label && (
        <motion.span
          variants={itemVariants}
          className={`accent-handwritten block text-2xl sm:text-3xl ${labelColor} mb-2 tracking-wide`}
        >
          {label}
        </motion.span>
      )}

      <motion.h2
        variants={itemVariants}
        className={`heading-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-wide ${titleColor} leading-tight mb-4`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={itemVariants}
          className={`font-sans text-sm sm:text-base md:text-lg ${subtitleColor} font-light leading-relaxed max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </motion.p>
      )}
      
      <motion.div
        variants={itemVariants}
        className={`w-12 h-[1px] ${light ? "bg-butter/30" : "bg-caramel/30"} mt-6 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
