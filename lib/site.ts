/* Micromansions™ — global site configuration. */

export const site = {
  name: "Micromansions",
  /** marketing tagline (infinity logo) */
  tagline: "Infinite Possibilities",
  /** registered trademark wordmark */
  registeredMark: "Epitome of Wealth",
  since: "2020",
  domain: "micromansions.com",

  description:
    "Make-in-India prefab homes for the world. Plug-and-play wooden A-frames, " +
    "cottages, cabins and mansions — factory-built, delivered, and installed in " +
    "as little as 45 days, with a 25-year warranty.",

  /** parent brand — outbound */
  parent: {
    name: "Farm Mansions",
    mark: "Farm Mansions™",
    url: "https://farmmansions.in",
  },

  contact: {
    phoneDisplay: "+91 73037 62333",
    phoneHref: "tel:+917303762333",
    whatsapp: "https://wa.me/917303762333",
    email: "Wealth@FarmMansions.in",
    emailHref: "mailto:Wealth@FarmMansions.in",
    factory: "Naugaon, Rajasthan, India",
  },

  /** trademark registry record */
  trademark: {
    wordmark: "MICROMANSIONS (Epitome of Wealth)",
    applicationNo: "7013210",
    class: "Class 37 — Building Construction",
    proprietor: "Mr. Saket Mishra",
    filed: "17 May 2025",
  },

  nav: [
    { label: "Homes", href: "/homes" },
    { label: "Micro Farms", href: "/micro-farms" },
    { label: "How It Works", href: "/process" },
    { label: "About", href: "/about" },
  ],
} as const;

export type Site = typeof site;
