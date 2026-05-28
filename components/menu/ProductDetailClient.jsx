"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Plus, Minus, Info, ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";
import ProductCard from "@/components/common/ProductCard";

export default function ProductDetailClient({ product, relatedProducts }) {
  const { addToInquiry } = useInquiry();
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState(
    product.customizationOptions.reduce((acc, opt) => {
      acc[opt] = false;
      return acc;
    }, {})
  );
  const [isAdded, setIsAdded] = useState(false);

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleCustomizationToggle = (option) => {
    setSelectedCustomizations((prev) => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const handleInquirySubmit = () => {
    // Compile active customizations
    const activeOpts = Object.keys(selectedCustomizations).filter(
      (key) => selectedCustomizations[key]
    );

    const configs = {
      Quantity: quantity,
      Customizations: activeOpts.length > 0 ? activeOpts : ["Standard Customization"],
    };

    addToInquiry(product, quantity, configs);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-caramel hover:text-espresso transition-colors duration-300 mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Menu Catalogue</span>
        </Link>

        {/* Product core specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start mb-24">
          
          {/* Large Product Image - Left side */}
          <div className="lg:col-span-6 relative aspect-square rounded-3xl overflow-hidden border border-caramel/15 bg-beige/30 shadow-[0_20px_45px_rgba(197,139,84,0.04)]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.tags.includes("Best Seller") && (
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-caramel border border-cream/20">
                <span className="font-sans text-[8px] tracking-widest text-cream uppercase font-bold">
                  Bestseller
                </span>
              </div>
            )}
          </div>

          {/* Details & Customizations - Right side */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Category tag */}
            <span className="font-sans text-[10px] tracking-[0.25em] text-caramel uppercase font-bold mb-2">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-light text-espresso leading-snug mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <span className="font-sans text-2xl font-semibold text-caramel mb-6 block">
              ${product.price.toFixed(2)}
            </span>

            {/* Description */}
            <p className="font-sans text-xs sm:text-sm text-chocolate/85 font-light leading-relaxed mb-8">
              {product.longDescription || product.description}
            </p>

            {/* Specs Strip */}
            <div className="grid grid-cols-2 gap-4 border-y border-caramel/10 py-5 mb-8 font-sans text-xs">
              <div className="flex gap-2.5 items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-caramel" />
                <span className="text-chocolate/55 uppercase tracking-widest text-[9px]">Oven Bake Time:</span>
                <span className="text-espresso font-semibold">{product.bakeTime || "Continuous"}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-caramel" />
                <span className="text-chocolate/55 uppercase tracking-widest text-[9px]">Est. Calories:</span>
                <span className="text-espresso font-semibold">{product.calories || "--"} kcal</span>
              </div>
            </div>

            {/* Customization Options Checkboxes */}
            {product.customizationOptions.length > 0 && (
              <div className="mb-8">
                <h4 className="font-sans text-xs tracking-widest text-espresso font-bold uppercase mb-4 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-caramel" />
                  <span>Customization Request:</span>
                </h4>
                <div className="flex flex-col gap-3">
                  {product.customizationOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-3 p-3.5 rounded-2xl border border-caramel/10 bg-cream/50 hover:border-caramel/30 transition-colors duration-300 cursor-pointer text-xs font-sans font-light text-chocolate"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCustomizations[option]}
                        onChange={() => handleCustomizationToggle(option)}
                        className="w-4 h-4 accent-caramel border-caramel/20 rounded focus:ring-0 focus:ring-offset-0 cursor-pointer"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action Button */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              {/* Quantity Counter */}
              <div className="flex items-center justify-between border border-caramel/25 bg-cream/70 rounded-full px-5 py-3">
                <button
                  onClick={decrementQty}
                  className="p-1 text-chocolate hover:text-caramel transition-colors"
                  aria-label="Reduce Quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-sans text-xs font-bold text-espresso px-6 select-none">
                  {quantity}
                </span>
                <button
                  onClick={incrementQty}
                  className="p-1 text-chocolate hover:text-caramel transition-colors"
                  aria-label="Increase Quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Inquiry Action */}
              <button
                onClick={handleInquirySubmit}
                className={`flex-grow flex items-center justify-center gap-2 font-sans font-semibold tracking-widest uppercase text-xs py-4 px-8 rounded-full border transition-all duration-500 cursor-pointer ${
                  isAdded
                    ? "bg-espresso border-espresso text-cream"
                    : "bg-caramel border-caramel text-cream hover:bg-espresso hover:border-espresso"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Inquiry Cart
                  </>
                ) : (
                  <>
                    Add Item to Inquiry
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Detail Ingredients & Sourcing Accordions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-caramel/10 pt-16 mb-24">
          <div className="lg:col-span-5">
            <h3 className="heading-serif text-xl sm:text-2xl font-light text-espresso mb-4">
              Premium Ingredients & Sourcing
            </h3>
            <p className="font-sans text-xs sm:text-sm text-chocolate/75 font-light leading-relaxed">
              We list all ingredients inside our baked goods transparently. We never hide preservatives or synthetic colors, partnering instead with organic grain producers.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.ingredients.map((ingredient) => (
              <div
                key={ingredient}
                className="flex gap-3 items-center p-4 rounded-2xl border border-caramel/5 bg-beige/20 text-xs font-sans font-light text-espresso"
              >
                <div className="w-5 h-5 rounded-full bg-caramel/10 text-caramel flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>{ingredient}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products Recommendations */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="border-t border-caramel/10 pt-16 mb-10 flex items-center justify-between">
              <h3 className="heading-serif text-2xl font-light text-espresso tracking-wide">
                You May Also Savour
              </h3>
              <Link
                href="/menu"
                className="flex items-center gap-1 font-sans text-[10px] tracking-widest uppercase font-semibold text-caramel hover:text-espresso transition-colors duration-300"
              >
                <span>Full Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard product={p} key={p.id} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
