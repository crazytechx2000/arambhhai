export interface Project {
  id: string;
  title: string;
  category:
    | "Personal Portfolio"
    | "Business Website"
    | "School Website"
    | "Café Website"
    | "Product Landing Page"
    | "Local Business Website";
  description: string;
  image?: string;
  liveUrl?: string;
  tech?: string;
  isConcept: boolean;
}

export const projects: Project[] = [
  {
    id: "adarsh-shukla-portfolio",
    title: "Adarsh Shukla Portfolio",
    category: "Personal Portfolio",
    description:
      "A clean personal portfolio website designed to showcase skills, projects, experience, and contact information in a professional way.",
    image:
      "https://res.cloudinary.com/usxchg35/image/upload/v1789282089/Screenshot_2026-09-10_201754.webp",
    liveUrl: "https://adarshshukla0001.vercel.app/",
    isConcept: true,
  },
  {
    id: "vertex-consulting",
    title: "Vertex Consulting",
    category: "Business Website",
    description:
      "A modern website for a professional consulting business, with clear service information, company details, and a simple contact experience.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=95",
    liveUrl: "",
    isConcept: true,
  },
  {
    id: "brightpath-academy",
    title: "BrightPath Academy",
    category: "School Website",
    description:
      "An informative school website featuring academics, facilities, admissions, announcements, and essential contact information.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=95",
    liveUrl: "",
    isConcept: true,
  },
  {
    id: "brew-and-bean",
    title: "Brew & Bean",
    category: "Café Website",
    description:
      "A simple and inviting café website with menu highlights, opening hours, location details, and contact information.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=95",
    liveUrl: "",
    isConcept: true,
  },
  {
    id: "launchly",
    title: "Launchly",
    category: "Product Landing Page",
    description:
      "A focused landing page created to introduce a digital product, highlight its key features, and guide visitors toward a clear action.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=95",
    liveUrl: "",
    isConcept: true,
  },
  {
    id: "urbancraft-studio",
    title: "UrbanCraft Studio",
    category: "Local Business Website",
    description:
      "A professional website for a small local business, presenting its services, work, business information, and an easy way for customers to get in touch.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=95",
    liveUrl: "",
    isConcept: true,
  },
];
