"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import ProductCard from "@/components/common/ProductCard";
import SectionHeading from "@/components/common/SectionHeading";
import { products } from "@/data/products";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function HorizontalMenuScroll() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const horizontalProducts = products.slice(0, 5);

  return (
    <section className="py-10 sm:py-14 bg-beige/25 border-b border-caramel/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <SectionHeading
            label="Editorial Showcase"
            title="The Daily Fresh Batches"
            subtitle="Slide through our freshly baked croissants, sourdoughs, and pastries as they emerge from the stone ovens."
            align="left"
            className="mb-0"
          />

          <div className="flex items-center gap-3 flex-shrink-0 self-center sm:self-auto">
            <button
              onClick={scrollLeft}
              className="p-3 rounded-full border border-caramel/20 bg-cream text-caramel hover:bg-caramel hover:text-cream hover:border-caramel transition-all duration-300"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 rounded-full border border-caramel/20 bg-cream text-caramel hover:bg-caramel hover:text-cream hover:border-caramel transition-all duration-300"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-3 -mx-4 px-4 sm:-mx-6 sm:px-6"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {horizontalProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="min-w-[240px] sm:min-w-[280px] lg:min-w-[320px] flex-shrink-0"
            >
              <ProductCard product={product} layout="horizontal" />
            </motion.div>
          ))}

          <div className="min-w-[240px] sm:min-w-[280px] lg:min-w-[320px] flex-shrink-0 p-6 sm:p-8 rounded-3xl border border-dashed border-caramel/25 bg-cream/60 flex flex-col justify-center items-center text-center">
            <span className="accent-handwritten text-caramel text-xl sm:text-2xl mb-1">
              Baked Fresh Daily
            </span>
            <h4 className="heading-serif text-lg sm:text-xl font-medium text-espresso mb-3 uppercase tracking-wider">
              Explore the Whole Menu
            </h4>
            <p className="font-sans text-xs text-chocolate/85 font-light leading-relaxed mb-6">
              Discover our organic cookies, seasonal tarts, premium milk beverages, and more.
            </p>
            <Link
              href="/menu"
              className="inline-flex min-w-[180px] items-center justify-center gap-1.5 whitespace-nowrap font-sans font-semibold tracking-widest uppercase text-[10px] bg-espresso text-cream hover:bg-caramel rounded-full px-5 py-3.5 transition-colors duration-300 group"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        <p className="text-center font-sans text-[10px] tracking-widest text-caramel/50 uppercase mt-2">
          Drag or use arrows to explore
        </p>
      </div>
    </section>
  );
}
