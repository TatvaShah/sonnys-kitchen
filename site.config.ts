import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Sonny's Kitchen",
  tagline: "Soul food pickup plates in Pickering, open every evening.",
  category: "Soul food kitchen",
  schemaType: "FoodEstablishment",
  area: "Pickering, ON",
  siteUrl: "https://sonnys-kitchen-ca.vercel.app",

  theme: {
    preset: "warm-food",
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Soul food pickup in Pickering",
    headline: "Real food for friends and family",
    subhead: "Sonny's Kitchen is a soul food kitchen in Pickering, open every day from 6 PM to 11 PM for pickup plates. Enjoy steak, wings and shrimp over fries, extra seasoned, with plates from $20 to $45. We take same day orders, preorders and catering. DM to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/sonnyskitchen.to" },
    images: [
      { src: "/images/post-2.jpg", alt: "A takeout plate of sliced steak, shrimp and toast from Sonny's Kitchen", width: 1215, height: 2160 },
      { src: "/images/post-4.jpg", alt: "A takeout container of steak, wings and shrimp over fries from Sonny's Kitchen", width: 1215, height: 2160 },
      { src: "/images/post-7.jpg", alt: "A close up of sauced steak and shrimp over fries from Sonny's Kitchen", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Pickup plates from $20 to $45",
    "Steak, wings and shrimp over fries",
    "Open every day, 6 PM to 11 PM",
    "Same day orders, preorders and catering",
  ],

  about: {
    title: "Welcome to Sonny's Kitchen",
    body: [
      "Sonny's Kitchen serves soul food in Pickering, Durham Region. Our pickup plates include steak, wings and shrimp over fries, extra seasoned, and plates range from $20 to $45.",
      "We are open every day from 6 PM to 11 PM, with pickup in Pickering. We do same day orders, preorders and catering, and stop accepting new orders at 10 PM. Pickup time slots are in 30 minute intervals from 6 PM to 11 PM. DM to order.",
    ],
    image: { src: "/images/post-4.jpg", alt: "A takeout container of steak, wings and shrimp over fries from Sonny's Kitchen", width: 1215, height: 2160 },
  },

  menu: {
    label: "Menu",
    title: "Pickup plates",
    variant: "list",
    showPrices: false,
    priceNote: "Pickup plates are $20 to $45. DM to order.",
    groups: [
      {
        title: "Plates and catering",
        items: [
          { name: "Pickup plates", description: "Soul food plates for pickup in Pickering, $20 to $45." },
          { name: "Steak, wings and shrimp over fries", description: "Extra seasoned, as shown on a recent plate." },
          { name: "Soul food catering", description: "Catering available in Durham Region, with pickup in Pickering." },
          { name: "Same day orders and preorders", description: "Same day orders and preorders, with pickup slots every 30 minutes from 6 PM to 11 PM." },
        ],
      },
    ],
    footnote: "DM to order. Pickup in Pickering, ON.",
  },

  gallery: {
    title: "Recent plates",
    items: [
      { src: "/images/post-2.jpg", width: 1215, height: 2160, alt: "A takeout plate of sliced steak, shrimp and toast from Sonny's Kitchen", caption: "Steak and shrimp plate", href: "https://www.instagram.com/p/DgnI4YvhinA/" },
      { src: "/images/post-4.jpg", width: 1215, height: 2160, alt: "A takeout container of steak, wings and shrimp over fries from Sonny's Kitchen", caption: "Steak, wings and shrimp over fries", href: "https://www.instagram.com/p/Dgcp_pcBsmA/" },
      { src: "/images/post-7.jpg", width: 720, height: 1280, alt: "A close up of sauced steak and shrimp over fries from Sonny's Kitchen", caption: "Extra seasoned plate", href: "https://www.instagram.com/p/DgVCBZbhspY/" },
      { src: "/images/post-3.jpg", width: 1215, height: 2160, alt: "Catering trays of steak, mac and cheese and potatoes from Sonny's Kitchen", caption: "Catering trays", href: "https://www.instagram.com/p/DgjABl5tVw3/" },
      { src: "/images/post-5.jpg", width: 1215, height: 2160, alt: "A takeout container of sliced steak and toast from Sonny's Kitchen", caption: "A steak plate", href: "https://www.instagram.com/p/Dga5Ihxhhu7/" },
      { src: "/images/post-8.jpg", width: 1290, height: 2294, alt: "Sliced steak with shrimp and toast in a takeout container from Sonny's Kitchen", caption: "Steak and shrimp", href: "https://www.instagram.com/p/DgKqhirBxMy/" },
      { src: "/images/post-10.jpg", width: 1215, height: 2160, alt: "Two takeout plates of steak with shrimp and toast from Sonny's Kitchen", caption: "Pickup plates", href: "https://www.instagram.com/p/Df2VaZbpRKi/" },
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A sliced steak plate with sides in takeout containers from Sonny's Kitchen", caption: "A soul food plate", href: "https://www.instagram.com/p/Dgp8kKKBbWB/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sonnyskitchen.to",
    embeds: ["https://www.instagram.com/p/DgnI4YvhinA/", "https://www.instagram.com/p/Dgcp_pcBsmA/", "https://www.instagram.com/p/DgVCBZbhspY/"],
  },

  order: {
    label: "How to order",
    title: "DM to order",
    intro: "DM us on Instagram to order. We are open every day from 6 PM to 11 PM for pickup in Pickering. We do same day orders, preorders and catering, and stop accepting new orders at 10 PM.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Sonny's Kitchen! I would like to place an order.\nOrder:\nPickup time:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/sonnyskitchen.to" },
    ],
    note: "Pickup in Pickering, ON. Open every day, 6 PM to 11 PM.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us on Instagram to order. Pickup is in Pickering." },
    { q: "What are your hours?", a: "We are open every day from 6 PM to 11 PM, and stop accepting new orders at 10 PM. Pickup time slots are in 30 minute intervals." },
    { q: "Do you cater?", a: "Yes, we do same day orders, preorders and soul food catering in Durham Region, with pickup in Pickering." },
  ],

  contact: {
    title: "Contact",
    area: "Pickering, ON",
    hours: [{ days: "Every day", time: "6 PM to 11 PM, pickup" }],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sonnyskitchen.to/" },
    ],
  },

  seo: {
    title: "Sonny's Kitchen | Soul food pickup plates in Pickering",
    description: "Soul food pickup plates in Pickering, $20 to $45, including steak, wings and shrimp over fries. Open every day 6 PM to 11 PM. Same day orders, preorders and catering. DM to order.",
    keywords: ["Sonny's Kitchen", "soul food Pickering", "pickup plates Pickering", "Durham soul food"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
