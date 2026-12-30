export const siteConfig = {
  name: "ArambhHai",
  tagline: "A strong start for your website.",
  description:
    "ArambhHai designs and builds modern static websites and web application interfaces for businesses, professionals, and growing brands.",
  url: "https://www.arambhhai.me",
  email: "team@arambhhai.me",
  phone: "+91 89290 27729",
  whatsappNumber: "918929027729",
  whatsappUrl:
    "https://wa.me/918929027729?text=Hi%20ArambhHai%2C%20I%20am%20contacting%20you%20from%20your%20website%20for%20an%20enquiry.",

  fiverrUrl: "https://www.fiverr.com/s/61YXA0R",

  socialLinks: {
    instagram: "",
    linkedin: "",
  },

  nav: [
    { label: "Home", href: "/#top" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Process", href: "/#process" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
