"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import SectionHeading from "@/components/common/SectionHeading";
import ProductCard from "@/components/common/ProductCard";
import { products } from "@/data/products";
import { Search, Filter, SlidersHorizontal } from "lucide-react";

// Wrap core menu logic in Suspense to resolve searchParams client-side safely in Next.js
function MenuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");

  // Read URL query parameters to pre-filter categories on page entry
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setActiveCategory(catParam);
    }
  }, [searchParams]);

  const categories = [
    { id: "all", name: "All Delicacies" },
    { id: "croissants", name: "Croissants" },
    { id: "cakes", name: "Cakes" },
    { id: "breads", name: "Breads" },
    { id: "cookies", name: "Cookies" },
    { id: "pastries", name: "Pastries" },
    { id: "beverages", name: "Beverages" },
  ];

  const tags = [
    { id: "all", name: "All Grains" },
    { id: "best seller", name: "Best Seller" },
    { id: "premium", name: "Premium" },
    { id: "eggless", name: "Eggless" },
    { id: "fresh today", name: "Fresh Today" },
  ];

  const handleCategorySelect = (catId) => {
    setActiveCategory(catId);
    // Sync category parameter with URL
    if (catId === "all") {
      router.push("/menu", { scroll: false });
    } else {
      router.push(`/menu?category=${catId}`, { scroll: false });
    }
  };

  // Filter products based on active criteria
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesTag = true;
    if (selectedTag !== "all") {
      if (selectedTag === "eggless") {
        matchesTag = product.tags.includes("Eggless") || product.tags.includes("Eggless Available");
      } else {
        matchesTag = product.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase());
      }
    }

    return matchesCategory && matchesSearch && matchesTag;
  });

  return (
    <>
      <SEOMetadata type="Bakery" />

      {/* Page Header */}
      <section className="relative pt-36 pb-16 sm:pb-20 bg-espresso text-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="accent-handwritten text-butter text-2xl sm:text-3xl block mb-2">
            The Daily Selection
          </span>
          <h1 className="heading-serif text-4xl sm:text-5xl font-light tracking-wide text-cream uppercase mb-4">
            Our Fine Menu
          </h1>
          <p className="font-sans text-xs text-cream/70 max-w-xl mx-auto font-light leading-relaxed mb-6">
            Browse our complete roster of artisan croissants, organic breads, celebratory cakes, and hot heirloom espresso beverages.
          </p>
          <div className="w-12 h-[1px] bg-butter/30 mx-auto" />
        </div>
      </section>

      {/* Main Filter and Product Section */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Search & Filter Panels */}
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-12 border-b border-caramel/10 pb-8">
            
            {/* Elegant Search Input */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-caramel/55" />
              <input
                type="text"
                placeholder="Search sourdough, pastries, cookies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 bg-beige/30 border border-caramel/15 focus:border-caramel focus:outline-none rounded-full font-sans text-xs tracking-wide text-espresso transition-colors duration-300 placeholder:text-chocolate/40"
              />
            </div>

            {/* Specialized Dietary Filter Badges */}
            <div className="flex flex-wrap gap-2 items-center w-full lg:w-auto justify-start lg:justify-end">
              <div className="flex items-center gap-1.5 text-chocolate/55 font-sans text-[10px] tracking-wider uppercase font-semibold mr-2">
                <Filter className="w-3.5 h-3.5 text-caramel" />
                <span>Filter Dietary:</span>
              </div>
              {tags.map((tag) => {
                const isSelected = selectedTag === tag.id;
                return (
                  <button
                    key={tag.id}
                    onClick={() => setSelectedTag(tag.id)}
                    className={`px-4 py-2 rounded-full font-sans text-[10px] tracking-widest uppercase font-semibold border transition-all duration-300 ${
                      isSelected
                        ? "bg-espresso border-espresso text-cream"
                        : "bg-transparent border-caramel/15 text-chocolate/75 hover:border-caramel hover:text-caramel"
                    }`}
                  >
                    {tag.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Tab Category Navigation bar */}
          <div className="flex overflow-x-auto gap-2 pb-6 mb-12 scrollbar-none border-b border-caramel/5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-6 py-3 rounded-full font-sans text-xs tracking-widest uppercase font-semibold border flex-shrink-0 transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "bg-caramel border-caramel text-cream shadow-[0_8px_20px_rgba(197,139,84,0.15)]"
                      : "bg-transparent border-caramel/10 text-espresso/70 hover:border-caramel hover:text-espresso"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Dynamic Grid Layout */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={product.id}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col justify-center items-center py-16 text-center"
                >
                  <SlidersHorizontal className="w-10 h-10 text-caramel/30 mb-4" />
                  <h3 className="heading-serif text-xl font-medium text-espresso mb-2">No delicacies found</h3>
                  <p className="font-sans text-xs text-chocolate/75 max-w-xs font-light leading-relaxed">
                    Try adjusting your keyword query or expanding category filters to locate your baked goods.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </>
  );
}

export default function MenuPage() {
  return (
    <PageTransition>
      <Suspense
        fallback={
          <div className="w-full h-screen flex items-center justify-center bg-cream">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-caramel border-t-transparent animate-spin" />
              <span className="font-sans text-[10px] tracking-widest text-caramel uppercase">
                Loading Menu Selection...
              </span>
            </div>
          </div>
        }
      >
        <MenuContent />
      </Suspense>
    </PageTransition>
  );
}
