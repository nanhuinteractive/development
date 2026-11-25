import React from "react";

interface ProductJsonLdProps {
  name: string;
  description: string;
  image: string;
  price: number;
  currency: string;
}

export function ProductJsonLd({ name, description, image, price, currency }: ProductJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": name,
    "image": image,
    "description": description,
    "offers": {
      "@type": "Offer",
      "price": price.toString(),
      "priceCurrency": currency,
      "availability": "https://schema.org/InStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQJsonLdProps {
  mainEntity: FAQItem[];
}

export function FAQJsonLd({ mainEntity }: FAQJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": mainEntity.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface SoftwareApplicationJsonLdProps {
  name: string;
  description: string;
  image: string;
  operatingSystem: string;
  applicationCategory: string;
  price?: string;
  priceCurrency?: string;
}

export function SoftwareApplicationJsonLd({
  name,
  description,
  image,
  operatingSystem,
  applicationCategory,
  price = "0",
  priceCurrency = "USD"
}: SoftwareApplicationJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "image": image,
    "description": description,
    "operatingSystem": operatingSystem,
    "applicationCategory": applicationCategory,
    "offers": {
      "@type": "Offer",
      "price": price,
      "priceCurrency": priceCurrency
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
