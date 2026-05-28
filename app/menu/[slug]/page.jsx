import React from "react";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/menu/ProductDetailClient";
import SEOMetadata from "@/components/common/SEOMetadata";

// Dynamic metadata generation for premium search engine parsing
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found - L'Étoile Bakery",
      description: "This artisan delicacy could not be found.",
    };
  }

  return {
    title: `${product.name} - L'Étoile Artisan Bakery`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

// Generate static routes at build time for instant page loading speed
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Retrieve 3 related products in same category (excluding active item)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <SEOMetadata type="Product" data={product} />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
