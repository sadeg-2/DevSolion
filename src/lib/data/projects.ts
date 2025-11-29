import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    title: "FinanceFlow",
    description:
      "A comprehensive financial management platform with real-time analytics, budgeting tools, and investment tracking.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    category: "Web Application",
  },
  {
    id: "2",
    title: "HealthTrack Pro",
    description:
      "Mobile health and fitness tracking app with AI-powered workout recommendations and nutrition planning.",
    techStack: ["React Native", "Node.js", "MongoDB", "TensorFlow", "Redis"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    category: "Mobile App",
  },
  {
    id: "3",
    title: "CloudScale",
    description:
      "Enterprise-grade cloud infrastructure management platform with automated scaling and cost optimization.",
    techStack: ["React", "Go", "Kubernetes", "Terraform", "AWS"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    category: "Cloud Platform",
  },
  {
    id: "4",
    title: "ShopSphere",
    description:
      "Modern e-commerce platform with AI-driven product recommendations and seamless payment integration.",
    techStack: ["Next.js", "Stripe", "Sanity CMS", "Vercel", "TypeScript"],
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80",
    category: "E-commerce",
  },
  {
    id: "5",
    title: "EduConnect",
    description:
      "Interactive online learning platform with live classes, assessments, and progress tracking for students.",
    techStack: ["Vue.js", "Firebase", "WebRTC", "Node.js", "Socket.io"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
    category: "Education",
  },
  {
    id: "6",
    title: "DataViz Dashboard",
    description:
      "Real-time data visualization and analytics dashboard for business intelligence and decision making.",
    techStack: ["React", "D3.js", "GraphQL", "ClickHouse", "Docker"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    category: "Analytics",
  },
];
