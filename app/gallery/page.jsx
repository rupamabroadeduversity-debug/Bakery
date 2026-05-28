"use client";

import React, { useState } from "react";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import SectionHeading from "@/components/common/SectionHeading";
import { galleryItems } from "@/data/gallery";
import { Eye, X, ArrowLeft, ArrowRight } from "lucide-react";

export default function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = [
    { id: "all", name: "All Media" },
    { id: "pastry", name: "Pastry Studio" },
    { id: "bread", name: "Ancient Breads" },
    { id: "custom", name: "Catering & Events" },
    { id: "studio", name: "Our Kitchen" },
  ];

  // Filter items
  const filteredItems = galleryItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <PageTransition>
      <SEOMetadata type="Bakery" />

      {/* Hero Header */}
      <section className="relative pt-36 pb-16 sm:pb-20 bg-espresso text-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="accent-handwritten text-butter text-2xl sm:text-3xl block mb-2">
            The Visual Studio
          </span>
          <h1 className="heading-serif text-4xl sm:text-5xl font-light tracking-wide text-cream uppercase mb-4">
            Bakehouse Gallery
          </h1>
          <p className="font-sans text-xs text-cream/70 max-w-xl mx-auto font-light leading-relaxed mb-6">
            Witness the craftsmanship in every fold of laminated butter, direct stone scoring, and premium custom event setups.
          </p>
          <div className="w-12 h-[1px] bg-butter/30 mx-auto" />
        </div>
      </section>

      {/* Gallery masonry Section */}
      <section className="py-16 sm:py-20 bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filter Pills */}
          <div className="flex overflow-x-auto gap-2 pb-6 mb-12 scrollbar-none border-b border-caramel/5 justify-start md:justify-center">
            {categories.map((cat) => {
              const isActive = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setFilter(cat.id);
                    setLightboxIndex(null); // Reset lightbox pointers to avoid category overflows
                  }}
                  className={`px-5 py-2.5 rounded-full font-sans text-xs tracking-widest uppercase font-semibold border flex-shrink-0 transition-all duration-500 cursor-pointer ${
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

          {/* Grid Layout - CSS Columns for perfect, native masonry alignment */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className={`break-inside-avoid relative overflow-hidden rounded-3xl border border-caramel/10 bg-cream shadow-[0_15px_30px_rgba(30,16,10,0.02)] group cursor-pointer ${item.aspect}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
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
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal overlay - Full screen overlay with controls */}
      {activeItem && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 w-full h-screen bg-espresso/95 z-50 flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close Panel Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full border border-cream/10 bg-cream/5 text-cream hover:bg-caramel hover:border-caramel hover:text-cream transition-all duration-300"
            aria-label="Close Lightbox"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Previous image arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full border border-cream/10 bg-cream/5 text-cream hover:bg-caramel hover:border-caramel hover:text-cream transition-all duration-300"
            aria-label="Previous image"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Lightbox Frame Area */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center relative"
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.5)] border border-cream/10"
            />
            <div className="mt-4 text-center">
              <span className="font-sans text-[9px] tracking-[0.25em] text-butter uppercase font-semibold mb-1 block">
                {activeItem.category}
              </span>
              <p className="heading-serif text-cream text-lg sm:text-xl font-light">
                {activeItem.title}
              </p>
            </div>
          </div>

          {/* Next image arrow */}
          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full border border-cream/10 bg-cream/5 text-cream hover:bg-caramel hover:border-caramel hover:text-cream transition-all duration-300"
            aria-label="Next image"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </PageTransition>
  );
}
