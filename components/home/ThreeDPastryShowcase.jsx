"use client";

import React from "react";
import Script from "next/script";
import SectionHeading from "@/components/common/SectionHeading";
import { Sparkles, Leaf, Timer } from "lucide-react";

export default function ThreeDPastryShowcase() {
  return (
    <section className="relative py-24 sm:py-32 bg-cream overflow-hidden border-b border-caramel/5">
      <Script
        src="https://unpkg.com/@splinetool/viewer@1.12.95/build/spline-viewer.js"
        type="module"
        strategy="afterInteractive"
      />

      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] border border-caramel/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[700px] border border-caramel/5 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <SectionHeading
          label="Interactive Craftsmanship"
          title="Designed In Three Dimensions"
          subtitle="Explore the precision geometry of our sweet French delicacies. Click, drag, and scroll to watch the baking layers interact with light."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
          {/* Scientific Info - Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-8 order-2 lg:order-1">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-caramel/10 text-caramel rounded-2xl flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="heading-serif text-xl font-medium text-espresso mb-2">
                  Glazing & Reflections
                </h3>
                <p className="font-sans text-xs sm:text-sm text-chocolate/85 font-light leading-relaxed">
                  Our customized mirror glazes and sugar coatings are fine-tuned to capture natural light, giving our pastries an elegant, high-gloss visual signature.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-caramel/10 text-caramel rounded-2xl flex-shrink-0">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <h3 className="heading-serif text-xl font-medium text-espresso mb-2">
                  Micro-Air Cavities
                </h3>
                <p className="font-sans text-xs sm:text-sm text-chocolate/85 font-light leading-relaxed">
                  Inside each macaron shell lie microscopic pocket chambers that trap air, achieving that famous crumbly outer shell and soft, melt-in-the-mouth core.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-caramel/10 text-caramel rounded-2xl flex-shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h3 className="heading-serif text-xl font-medium text-espresso mb-2">
                  Sicilian Pistachio Filling
                </h3>
                <p className="font-sans text-xs sm:text-sm text-chocolate/85 font-light leading-relaxed">
                  Whipped to a velvety density, our fillings balance pure butter fat and concentrated nut paste, creating structural stability and rich depth.
                </p>
              </div>
            </div>
          </div>

          {/* 3D Model Interactive Frame - Right Column */}
          <div className="lg:col-span-7 h-[350px] sm:h-[450px] md:h-[500px] w-full bg-caramel-gradient border border-caramel/15 rounded-3xl overflow-hidden relative shadow-[0_30px_70px_rgba(197,139,84,0.05)] order-1 lg:order-2">
            {/* Visual Instruction Badge */}
            <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full border border-caramel/20 bg-cream/80 backdrop-blur-md flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-caramel animate-ping" />
              <span className="font-sans text-[9px] tracking-widest text-caramel uppercase font-semibold">
                Interact With 3D Pastry
              </span>
            </div>

            {/* Spline Viewer Container */}
            <div className="w-full h-full">
              <spline-viewer
                url="https://prod.spline.design/g03HhmQ8sUgo0CUo/scene.splinecode"
                style={{ width: "100%", height: "100%", background: "transparent" }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
