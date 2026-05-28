import React from "react";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import Hero from "@/components/home/Hero";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import BestSellers from "@/components/home/BestSellers";
import AboutPreview from "@/components/home/AboutPreview";
import HorizontalMenuScroll from "@/components/home/HorizontalMenuScroll";
import Testimonials from "@/components/home/Testimonials";
import GalleryPreview from "@/components/home/GalleryPreview";

export default function Home() {
  return (
    <PageTransition>
      {/* Search Engine Optimization Structured Schemas */}
      <SEOMetadata type="Bakery" />

      {/* Hero Cinematic Section */}
      <Hero />

      {/* Featured Categories Grid */}
      <FeaturedCategories />

      {/* Best-Selling Creations */}
      <BestSellers />

      {/* Chef Heritage Editorial Section */}
      <AboutPreview />

      {/* GSAP Horizontal Scrolling Rack Preview */}
      <HorizontalMenuScroll />

      {/* Sliding Reviews & Food Critics Testimonials */}
      <Testimonials />

      {/* Masonry-Style Gallery Preview */}
      <GalleryPreview />
    </PageTransition>
  );
}
