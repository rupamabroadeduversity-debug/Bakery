"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/common/SectionHeading";
import ProductCard from "@/components/common/ProductCard";
import Button from "@/components/common/Button";
import { products } from "@/data/products";
import { ArrowRight } from "lucide-react";

export default function BestSellers() {
  // Filter for products marked as Best Seller, capped at 3 for homepage visual excellence
  const bestSellers = products
    .filter((product) => product.tags.includes("Best Seller"))
    .slice(0, 3);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <section className="py-24 sm:py-32 bg-cream border-b border-caramel/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionHeading
          label="Artisan Signature"
          title="Bestselling Masterpieces"
          subtitle="Discover our most beloved daily offerings—each recipe perfected over years of trials and using exclusively single-origin grains, pure fats, and ancient yeasts."
        />

        {/* Product Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {bestSellers.map((product) => (
            <motion.div variants={itemVariants} key={product.id}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic CTA Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:px-10 sm:py-8 rounded-3xl border border-caramel/15 bg-caramel-gradient shadow-[0_15px_30px_rgba(197,139,84,0.03)]">
          <div className="text-center sm:text-left">
            <h4 className="heading-serif text-lg sm:text-xl font-medium text-espresso mb-1">
              Looking for something tailored?
            </h4>
            <p className="font-sans text-xs text-chocolate/85 font-light">
              We design premium customized wedding, anniversary, and private catering cakes.
            </p>
          </div>
          <Button
            href="/custom-orders"
            variant="outline"
            className="w-full sm:w-auto flex items-center justify-center gap-1.5"
          >
            <span>Custom Order Inquiry</span>
            <ArrowRight className="w-3.5 h-3.5 text-caramel group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>

      </div>
    </section>
  );
}
