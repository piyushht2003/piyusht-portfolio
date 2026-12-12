// ─────────────────────────────────────────────────────────────
// Portfolio Data — Single source of truth for all site content
// ─────────────────────────────────────────────────────────────

/* ── Types ─────────────────────────────────────────────────── */

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email";
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  summary?: string;
  description: string[];
  techStack: string[];
  location?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  techStack: string[];
  features: ProjectFeature[];
  liveUrl: string;
  githubUrl: string;
  image?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  graduationYear: string;
  location?: string;
}

export interface Stat {
  value: string;
  label: string;
}

/* ── Data ──────────────────────────────────────────────────── */

export const personalInfo: PersonalInfo = {
  name: "Piyush Singh Thakur",
  firstName: "Piyush",
  lastName: "Singh Thakur",
  title: "Frontend Developer",
  email: "piyushsinghthakur128@gmail.com",
  phone: "+91 8305036882",
  location: "Jabalpur, MP",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/piyushht2003",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/piyush-singh-thakur/",
      icon: "linkedin",
    },
    {
      label: "X",
      href: "https://x.com/pxvush",
      icon: "twitter",
    },
    {
      label: "Email",
      href: "mailto:piyushsinghthakur128@gmail.com",
      icon: "email",
    },
  ],
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const bio = `Frontend developer who builds fast, accessible, and visually compelling interfaces. I specialise in React & Next.js ecosystems and obsess over performance, motion design, and pixel-perfect craft.`;

export const bioShort = `I build interfaces that feel alive — fast, fluid, and impossibly smooth.`;

export const experience: ExperienceEntry[] = [
  {
    id: "nivsss-heritage",
    company: "Nivsss Heritage",
    role: "Frontend Developer Intern",
    startDate: "March 2024",
    endDate: "March 2025",
    location: "Jabalpur, India",
    summary:
      "Worked on developing the company's web presence for an ethnic apparel business, building its website from the ground up.",
    description: [
      "Developed responsive website interfaces using React.js, JavaScript, HTML, and Tailwind CSS.",
      "Built landing pages and product detail pages for the apparel catalogue.",
      "Created and refined multiple UI layouts to improve visual presentation and usability.",
      "Implemented interactive contact and WhatsApp enquiry functionality.",
      "Adapted website layouts for mobile, tablet, and desktop screens.",
    ],
    techStack: ["React.js", "JavaScript", "HTML", "Tailwind CSS"],
  },
];

export const projects: Project[] = [
  {
    id: "nivsss-heritage",
    name: "Nivsss Heritage",
    tagline: "E-commerce Website | Frontend Development",
    description:
      "Designed and developed a web experience for an ethnic apparel business, focusing on product presentation, responsive layouts, and customer enquiries.",
    techStack: ["React.js", "JavaScript", "HTML", "Tailwind CSS"],
    features: [
      {
        title: "Ground-Up Interface",
        description: "Built the website interface from scratch with React.js.",
      },
      {
        title: "Product & Reusable UI",
        description:
          "Developed product-focused pages and reusable UI components.",
      },
      {
        title: "Responsive Layouts",
        description:
          "Created responsive layouts across mobile, tablet, and desktop screen sizes.",
      },
      {
        title: "Enquiry Flows",
        description:
          "Integrated WhatsApp and contact-based enquiry interactions.",
      },
      {
        title: "Iterative Visual Craft",
        description:
          "Refined the visual design and catalogue presentation through multiple iterations.",
      },
    ],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    tagline: "Project Management Platform",
    description:
      "An open-source, AI-ready project management platform designed to help students, freelancers, and teams manage workflows. Built as a lightweight, highly responsive alternative with a custom retro-tech pixel-art aesthetic.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    features: [
      {
        title: "CSS Grid Illustrations",
        description: "Built 8-bit icons entirely out of dynamically mapped CSS grids.",
      },
      {
        title: "Procedural SVG Waves",
        description: "Engineered a responsive background pixel wave using mathematical SVG generation.",
      },
      {
        title: "Role-Based Workspaces",
        description: "Tailored environments for individuals, freelancers, and collaborative teams.",
      },
      {
        title: "Real-Time Syncing",
        description: "Core infrastructure designed to support live project updates and cross-platform sync.",
      },
    ],
    liveUrl: "https://taskflow-one-ivory.vercel.app/",
    githubUrl: "",
  },
  {
    id: "streampulse",
    name: "StreamPulse",
    tagline: "Next-Gen Live-Streaming SaaS",
    description:
      "A modern, ultra-low latency live-streaming platform built for real-time creator and audience interaction. Engineered using raw WebRTC protocols and LiveKit to reduce glass-to-glass delay to less than a second.",
    techStack: [
      "Next.js",
      "React",
      "WebRTC",
      "Neon PostgreSQL",
      "Upstash Redis",
      "NextAuth",
      "Tailwind CSS",
    ],
    features: [
      {
        title: "Zero-Latency Video",
        description: "Robust WebRTC pipeline routing traffic through global edge networks for sub-second video.",
      },
      {
        title: "Interactive Engine",
        description: "Upstash Redis cache and WebRTC data channels for handling thousands of concurrent live chat messages.",
      },
      {
        title: "Serverless Architecture",
        description: "Neon Serverless PostgreSQL managed via Prisma ORM for instant cold-starts and infinite scaling.",
      },
      {
        title: "Enterprise Security",
        description: "NextAuth.js with strict role-based routing for data isolation between public and private spaces.",
      },
    ],
    liveUrl: "https://streampulse-cyan.vercel.app/",
    githubUrl: "#",
  },
  {
    id: "vrtx-concept",
    name: "VRTX Concept",
    tagline: "Premium Agency Portfolio",
    description:
      "A high-end, immersive digital portfolio for a creative agency. Features cinematic page loads, buttery-smooth momentum scrolling, and complex typography animations.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Lenis"],
    features: [
      {
        title: "Cinematic Loading",
        description:
          "Custom loading screen with a simulated progress bar, glitch effects, and sliding doors.",
      },
      {
        title: "Momentum Scrolling",
        description:
          "Replaced native browser scrolling with Lenis for luxurious scrolling physics.",
      },
      {
        title: "Micro-Interactions",
        description:
          "Spring-physics-based, staggered word-by-word typography reveals using Framer Motion.",
      },
      {
        title: "Responsive Architecture",
        description:
          "Custom, full-screen animated mobile overlay menu with scroll-locking.",
      },
    ],
    liveUrl: "https://vrtxstudio.vercel.app/",
    githubUrl: "",
  },
  {
    id: "vespera-home",
    name: "Vespera Home",
    tagline: "Luxury E-Commerce Experience",
    description:
      "A high-end, responsive e-commerce homepage designed to mimic the premium feel of luxury editorial brands through bespoke typography, fluid animations, and a minimalist design system.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
    ],
    features: [
      {
        title: "Modern Architecture",
        description:
          "Modular frontend using Next.js App Router, separating Server and Client Components.",
      },
      {
        title: "Premium UI/UX",
        description:
          "Bespoke design system featuring a warm-neutral palette, glassmorphism, and custom typography.",
      },
      {
        title: "Fluid Interactions",
        description:
          "Smooth, scroll-aware sticky navigation and interactive image scaling micro-animations.",
      },
      {
        title: "Complex Layouts",
        description:
          "Asymmetric, masonry-style editorial image gallery built with advanced CSS Grid.",
      },
    ],
    liveUrl: "https://vespera-home.vercel.app/",
    githubUrl: "",
  },
  {
    id: "quickstay",
    name: "QuickStay",
    tagline: "Hotel Management SaaS",
    description:
      "A full-stack hotel management platform that streamlines bookings, room management, and guest services. Built with the MERN stack, it features real-time availability updates, a booking engine, and an admin dashboard for hotel operators.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    features: [
      {
        title: "Real-time Booking Engine",
        description:
          "Instant room availability checks and seamless reservation flow with conflict prevention.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Comprehensive analytics, revenue tracking, and room management interface for hotel operators.",
      },
      {
        title: "Guest Portal",
        description:
          "Self-service portal for guests to manage bookings, request services, and leave reviews.",
      },
      {
        title: "Payment Integration",
        description:
          "Secure payment processing with multiple gateway support and automated invoice generation.",
      },
    ],
    liveUrl: "https://quickstay-rose.vercel.app/",
    githubUrl: "https://github.com/piyushht2003/hotel-management-app",
  },
  {
    id: "worktrack",
    name: "WorkTrack",
    tagline: "Employee Management System",
    description:
      "An employee management application designed to track attendance, manage tasks, and monitor team productivity. Features role-based access control, real-time notifications, and detailed reporting dashboards.",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "Firebase",
    ],
    features: [
      {
        title: "Attendance Tracking",
        description:
          "Automated check-in/check-out with geolocation verification and overtime calculation.",
      },
      {
        title: "Task Management",
        description:
          "Kanban-style task boards with priority levels, deadlines, and team assignment workflows.",
      },
      {
        title: "Role-based Access",
        description:
          "Granular permission system supporting admin, manager, and employee access levels.",
      },
      {
        title: "Analytics & Reports",
        description:
          "Detailed productivity reports, attendance summaries, and exportable CSV/PDF reports.",
      },
    ],
    liveUrl: "https://work-track-employee-management-syst.vercel.app/",
    githubUrl: "https://github.com/piyushht2003/WorkTrack-Employee-Management-System",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      "Next.js",
      "React.js",
      "Node.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
    ],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "Vercel", "Firebase", "GCP", "VS Code", "Figma"],
  },
  {
    category: "Core Concepts",
    skills: [
      "Responsive Design",
      "Performance Optimisation",
      "SEO",
      "Accessibility",
      "REST APIs",
      "Component Architecture",
    ],
  },
];

export const education: Education = {
  degree: "B.Tech",
  field: "Computer Science & Engineering",
  institution: "St. Aloysius Institute of Technology",
  graduationYear: "2025",
  location: "Jabalpur, MP",
};

export const stats: Stat[] = [
  {
    value: "35%",
    label: "Re-render Reduction",
  },
  {
    value: "40%",
    label: "Layout Defects Reduced",
  },
  {
    value: "30%",
    label: "Page Load Improvement",
  },
  {
    value: "99.9%",
    label: "Uptime Maintained",
  },
];

// Paste 2-4 real tweet URLs from https://x.com/pxvush here to show them via X oEmbed
// when X_BEARER_TOKEN or X_RSS_URL are not configured:
export const xTweetUrls: string[] = [
  "https://x.com/pxvush/status/2131680392164016158",
  "https://x.com/pxvush/status/2131679762859032986",
  "https://x.com/pxvush/status/2131677192396689725",
];
