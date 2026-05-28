"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, ExternalLink } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";

export default function ProductCard({ product, layout = "grid" }) {
  const { addToInquiry } = useInquiry();
  const [isAdded, setIsAdded] = useState(false);

  const handleInquiryClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToInquiry(product, 1, { Type: "Standard Order" });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const getTagColor = (tag) => {
    switch (tag.toLowerCase()) {
      case "best seller":
        return "bg-caramel text-cream";
      case "premium":
        return "bg-gold text-espresso";
      case "eggless":
        return "bg-espresso text-cream";
      case "fresh today":
        return "bg-beige text-chocolate";
      default:
        return "bg-soft-beige text-espresso";
    }
  };

  if (layout === "horizontal") {
    return (
      <div className="group relative flex flex-col md:flex-row items-center gap-4 sm:gap-5 p-3 sm:p-4 rounded-3xl bg-cream border border-caramel/10 hover:border-caramel/35 hover:shadow-[0_15px_30px_rgba(30,16,10,0.03)] transition-all duration-500">
        <Link
          href={`/menu/${product.slug}`}
          className="relative block w-full md:w-40 lg:w-44 h-36 sm:h-40 md:h-40 lg:h-44 overflow-hidden rounded-2xl flex-shrink-0"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-espresso/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <ExternalLink className="w-5 h-5 text-cream" />
          </div>
        </Link>

        <div className="flex-grow w-full text-center md:text-left">
          <div className="flex flex-wrap justify-center md:justify-start gap-1.5 mb-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className={`text-[9px] font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full ${getTagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
          <Link href={`/menu/${product.slug}`}>
            <h4 className="heading-serif text-lg sm:text-xl font-medium text-espresso group-hover:text-caramel transition-colors duration-300 mb-1">
              {product.name}
            </h4>
          </Link>
          <p className="text-xs text-chocolate/70 font-sans font-light line-clamp-2 mb-3">
            {product.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-auto">
            <span className="font-sans text-sm font-semibold text-caramel">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleInquiryClick}
              className={`w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-sans text-[10px] tracking-wider uppercase font-semibold border transition-all duration-300 ${
                isAdded
                  ? "bg-espresso border-espresso text-cream"
                  : "bg-transparent border-caramel/25 text-caramel hover:bg-caramel hover:text-cream hover:border-caramel"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-3 h-3" />
                  Inquired
                </>
              ) : (
                <>
                  <Plus className="w-3 h-3" />
                  Add to Inquiry
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="group relative flex flex-col justify-between h-full p-4 rounded-3xl bg-cream border border-caramel/10 hover:border-caramel/35 hover:shadow-[0_20px_45px_rgba(30,16,10,0.04)] transition-all duration-500"
    >
      <div>
        <Link
          href={`/menu/${product.slug}`}
          className="relative block aspect-square w-full overflow-hidden rounded-2xl mb-4 bg-beige/35"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-espresso/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <ExternalLink className="w-6 h-6 text-cream" />
          </div>
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className={`text-[8px] sm:text-[9px] font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full ${getTagColor(
                  tag
                )}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </Link>

        <span className="text-[10px] sm:text-[11px] font-sans tracking-widest text-caramel uppercase font-semibold mb-1 block">
          {product.category}
        </span>
        <Link href={`/menu/${product.slug}`}>
          <h3 className="heading-serif text-lg sm:text-xl font-medium text-espresso group-hover:text-caramel transition-colors duration-300 mb-2 leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-chocolate/70 font-sans font-light line-clamp-2 mb-4 leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-caramel/5 pt-4 mt-auto">
        <span className="font-sans text-sm sm:text-base font-semibold text-espresso">
          ${product.price.toFixed(2)}
        </span>
        
        <button
          onClick={handleInquiryClick}
          className={`flex items-center justify-center gap-1 rounded-full p-2.5 sm:px-4 sm:py-2 border transition-all duration-300 font-sans text-[10px] tracking-wider uppercase font-semibold ${
            isAdded
              ? "bg-espresso border-espresso text-cream"
              : "bg-transparent border-caramel/25 text-caramel hover:bg-caramel hover:text-cream hover:border-caramel"
          }`}
          title="Add to inquiry list"
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Inquired</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Inquire</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
