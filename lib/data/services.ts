import type { LucideIcon } from "lucide-react";
import {
  Building2,
  UserRound,
  Rocket,
  RefreshCw,
  LayoutTemplate,
  Code2,
} from "lucide-react";

export interface Service {
  id: string;
  icon: LucideIcon;
  name: string;
  description: string;
  tag: string;
}

export const services: Service[] = [
  {
    id: "business-portfolio",
    icon: Building2,
    tag: "Static Website",
    name: "Business Portfolio",
    description:
      "A credible static website with clear service pages and company details, so visitors know what you do and how to reach you.",
  },
  {
    id: "personal-portfolio",
    icon: UserRound,
    tag: "Static Website",
    name: "Personal Portfolio",
    description:
      "A focused personal site that showcases your skills, work, and experience clearly to make a strong first impression.",
  },
  {
    id: "landing-page",
    icon: Rocket,
    tag: "Conversion Focused",
    name: "Landing Pages",
    description:
      "A single, high-impact page built around one clear goal — a product launch, campaign, or specific business offer.",
  },
  {
    id: "website-redesign",
    icon: RefreshCw,
    tag: "Modernization",
    name: "Website Redesigning",
    description:
      "A modern rebuild of your existing site — cleaner interface, faster loading, better usability, and mobile-first layout.",
  },
  {
    id: "web-app-design",
    icon: LayoutTemplate,
    tag: "UI / UX Design",
    name: "Web Application Designing",
    description:
      "Clean, practical interface and frontend design for web apps, dashboards, and digital tools tailored to your workflow.",
  },
  {
    id: "custom-static-website",
    icon: Code2,
    tag: "Tailored Build",
    name: "Custom Static Websites",
    description:
      "Lightweight, fast-loading static websites built from scratch around your content — never squeezed into a rigid template.",
  },
];
