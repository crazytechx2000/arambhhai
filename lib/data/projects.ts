export interface Project {
  id: string;
  title: string;
  category:
    | "Personal Portfolio"
    | "Business Website"
    | "Personal & Trust Website"
    | "Web Application Design";
  description: string;
  image?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "adarsh-shukla-portfolio",
    title: "Adarsh Shukla Portfolio",
    category: "Personal Portfolio",
    description:
      "Clean developer portfolio showcasing projects, skills, and direct contact.",
    image:
      "https://res.cloudinary.com/usxchg35/image/upload/v1789282089/Screenshot_2026-09-10_201754.webp",
    liveUrl: "https://adarshshukla0001.vercel.app/",
  },
  {
    id: "aggarwal-trading-agencies",
    title: "Aggarwal Trading Agencies",
    category: "Business Website",
    description:
      "Showroom & manufacturing website for appliances, electronics, and furniture.",
    image: "/images/projects/apexi-india.jpg",
    liveUrl: "https://apexiindia.com/",
  },
  {
    id: "gopal-krishna-ji-maharaj",
    title: "Param Pujya Shree Gopal Krishna Ji Maharaj",
    category: "Personal & Trust Website",
    description:
      "Bilingual spiritual website with katha schedules, seva details, and gallery.",
    image: "/images/projects/gopal-krishna-maharaj.jpg",
    liveUrl: "https://gopalkrishnajimaharaj.vercel.app/",
  },
  {
    id: "mansoo-cyber-desk",
    title: "Mansoo Cyber Desk",
    category: "Web Application Design",
    description:
      "Modern digital desk UI built for Cyber Cafes and CSC Centers.",
    image: "/images/projects/mansoo-cyber-desk.jpg",
  },
];
