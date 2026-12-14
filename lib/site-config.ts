export const siteConfig = {
  name: "Ro & Co",
  // Confirmed production domain.
  url: "https://theroandco.com",
  // Link destination only: do not render the address as visible text.
  contactUrl: "mailto:rohianudec14@gmail.com",
  location: "United Kingdom",
  positioning: "Independent Digital Product Studio",
  description:
    "Ro & Co is an independent digital product studio that builds and sells its own consumer apps and business tools. Our first product, ROLU, brings live captions into your browser on Windows and Mac.",
  // Set true only after the complete site has passed launch review.
  readyForIndexing: false,
  linkedinUrl: null as string | null,
  // Add confirmed disclosures and real policy pages before enabling these links.
  businessDisclosure: null as string | null,
  legalLinks: [] as { label: string; href: string }[],
  navigation: [
    { label: "Studio", href: "#about" },
    { label: "What we build", href: "#services" },
    { label: "Approach", href: "#approach" },
    { label: "Products", href: "#products" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export const contactHref = siteConfig.contactUrl ?? "#contact";
