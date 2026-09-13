export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand your goals, audience, content, and what your website needs to achieve.",
  },
  {
    step: "02",
    title: "Research & Plan",
    description:
      "We plan the page structure, content flow, features, and visual direction.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We create a clean, intuitive interface that works beautifully across every screen.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "We turn the approved design into a fast, responsive website using modern technologies.",
  },
  {
    step: "05",
    title: "Launch",
    description:
      "We test, optimize, and launch your website — with support when you need it.",
  },
];
