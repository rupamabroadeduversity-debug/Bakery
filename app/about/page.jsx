"use client";

import React from "react";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { Award, ShieldCheck, Heart, Sparkles, MapPin } from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      name: "Chef Marc-Antoine Moreau",
      role: "Founder & Master Baker",
      bio: "A third-generation Parisian baker, Marc-Antoine spent 15 years in Michelin-starred French kitchens before moving to San Francisco to bring high-end stone-oven craftsmanship to the West Coast.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Eléonore Laurent",
      role: "Head of Fine Pastries",
      bio: "Alumni of L'École Lenôtre in Paris, Eléonore manages our lamination schedules and sugar work. She treats confectionery as edible fine art, using floral extracts and seasonal fruit reductions.",
      image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&q=80&w=400",
    },
  ];

  return (
    <PageTransition>
      <SEOMetadata type="Bakery" />

      {/* Hero Editorial Cover */}
      <section className="relative pt-36 pb-20 sm:pb-28 bg-espresso text-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="accent-handwritten text-butter text-2xl sm:text-3xl block mb-2">
            The Artisan Heritage
          </span>
          <h1 className="heading-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide text-cream leading-tight max-w-4xl mx-auto mb-6">
            Baking as a Fine Art, <span className="italic font-serif">Slowly & Patiently</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-cream/70 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Step behind our stone hearths and discover the values of organic lamination, natural levains, and wild fermentation that define L'Étoile.
          </p>
          <div className="w-12 h-[1px] bg-butter/30 mx-auto" />
        </div>
      </section>

      {/* Philosophical Grid */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <span className="accent-handwritten text-caramel text-2xl block mb-2">Our Foundation</span>
              <h2 className="heading-serif text-3xl sm:text-4xl text-espresso font-light leading-snug tracking-wide mb-6">
                Why We Rest the Dough for 72 Hours
              </h2>
              <p className="font-sans text-xs sm:text-sm text-chocolate/85 font-light leading-relaxed mb-6">
                At L'Étoile, we reject industrial additives, active dry yeasts, and rushed baking schedules. Our signature breads and pastries undergo a rigorous cold proofing fermentation for up to three days. This allows natural organic lactic enzymes to digest complex starches, generating a low glycemic index, rich nut-like aroma, and that trademark custody crumb.
              </p>
              <p className="font-sans text-xs sm:text-sm text-chocolate/85 font-light leading-relaxed">
                By pairing this patience with heritage stone-ground wheat flour sourced from small California farms, we ensure our bread supports both local ecosystems and modern digestive health.
              </p>
            </div>
            
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-caramel/15 shadow-[0_20px_45px_rgba(197,139,84,0.04)]">
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"
                alt="Flour dusted across proofing proofers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 border-t border-caramel/10 pt-16">
            <div className="flex flex-col items-center text-center p-4">
              <div className="p-3.5 bg-caramel/10 rounded-2xl text-caramel mb-5">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="heading-serif text-lg font-medium text-espresso mb-3">Michelin Standards</h3>
              <p className="font-sans text-xs text-chocolate/75 font-light leading-relaxed">
                Our kitchen utilizes only certified Normandy butter, organic stone-milled flours, and Madagascar vanilla pod caviars.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="p-3.5 bg-caramel/10 rounded-2xl text-caramel mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="heading-serif text-lg font-medium text-espresso mb-3">50-Year Heritage Starter</h3>
              <p className="font-sans text-xs text-chocolate/75 font-light leading-relaxed">
                Our bread levain culture, 'Babette', was birthed in a Parisian suburban home in 1976 and fed continuously ever since.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="p-3.5 bg-caramel/10 rounded-2xl text-caramel mb-5">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="heading-serif text-lg font-medium text-espresso mb-3">Handmade Devotion</h3>
              <p className="font-sans text-xs text-chocolate/75 font-light leading-relaxed">
                We believe machine dough rollers strip character. Every sourdough fold and laminated layer is measured by direct human touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Master Artisans Section */}
      <section className="py-24 bg-beige/25 border-t border-caramel/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="The Hands Behind the Oven"
            title="Our Master Artisans"
            subtitle="Meet our culinary guides. Trained in French institutions and unified by a commitment to preserve heritage, slow-baking techniques."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((chef, idx) => (
              <div
                key={chef.name}
                className="group relative flex flex-col p-6 rounded-3xl bg-cream border border-caramel/10 hover:border-caramel/30 hover:shadow-[0_15px_30px_rgba(197,139,84,0.03)] transition-all duration-500"
              >
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-beige/40">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass border border-caramel/15">
                    <span className="font-sans text-[8px] sm:text-[9px] tracking-widest text-caramel uppercase font-bold">
                      {chef.role}
                    </span>
                  </div>
                </div>
                <h3 className="heading-serif text-xl font-medium text-espresso mb-2">
                  {chef.name}
                </h3>
                <p className="font-sans text-xs text-chocolate/75 font-light leading-relaxed">
                  {chef.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elegant Invitation CTA */}
      <section className="py-20 bg-espresso text-cream text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-caramel/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <span className="accent-handwritten text-butter text-2xl mb-1.5 block">Visit the Bakehouse</span>
          <h2 className="heading-serif text-2xl sm:text-3xl font-light tracking-wide mb-4">
            Emerging Fresh From the Stone Deck Daily
          </h2>
          <p className="font-sans text-xs text-cream/70 font-light leading-relaxed max-w-xl mx-auto mb-8">
            Experience the aroma of roasted wheat, toasted caramel, and fresh butter. Stop by our Design District bakehouse or submit inquiries online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button href="/menu" variant="gold">
              Explore Our Menu
            </Button>
            <Button href="/contact" variant="secondary" className="border-cream/25 text-cream hover:bg-cream hover:text-espresso">
              Find Our Bakehouse
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
