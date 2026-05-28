import React from "react";

export default function SEOMetadata({ type = "Bakery", data = {} }) {
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "name": "L'Étoile - Artisan Premium Bakery",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
    "@id": "https://letoile-bakery.com/#bakery",
    "url": "https://letoile-bakery.com",
    "telephone": "+1-800-555-BAKE",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "42 Golden Grain Ave",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "postalCode": "94107",
      "addressCountry": "US"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "06:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
      "https://instagram.com/letoile_bakery",
      "https://facebook.com/letoile_bakery"
    ]
  };

  let schema = defaultSchema;

  if (type === "Product") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": data.name,
      "image": data.image,
      "description": data.description,
      "offers": {
        "@type": "Offer",
        "price": data.price,
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "priceValidUntil": "2027-12-31"
      }
    };
  } else if (type === "CustomOrder") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Custom Cake Design & Premium Catering",
      "provider": defaultSchema,
      "description": "Tailored three-tiered celebration cakes, wedding desserts catering, and private event curation. Crafted with premium ingredients and customized styles."
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
