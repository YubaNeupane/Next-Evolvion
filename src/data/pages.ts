export interface PageSection {
  id: string;
  type: "hero" | "features" | "content" | "cards" | "contact" | "testimonials";
  title?: string;
  subtitle?: string;
  content?: string;
  image?: string;
  cta?: {
    text: string;
    href: string;
    variant?: "default" | "outline" | "secondary";
  };
  items?: Array<{
    id: string;
    title: string;
    description: string;
    image?: string;
    icon?: string;
    link?: string;
  }>;
}

export interface PageData {
  title: string;
  description: string;
  sections: PageSection[];
}

export const pageData: Record<string, PageData> = {
  about: {
    title: "About Next Evolvion",
    description:
      "Learn about our mission, values, and the team behind Next Evolvion.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "About Next Evolvion",
        subtitle: "Redefining Software Intelligence",
        content:
          "We are a U.S.-based IT company empowering businesses with next-generation technology that drives growth, creativity, and success. Expanding globally from the U.S. to Nepal and beyond.",
        cta: { text: "Join Our Team", href: "/careers" },
      },
      {
        id: "mission",
        type: "content",
        title: "Our Mission",
        content:
          "To empower businesses worldwide with innovative software solutions that transform how they operate, compete, and grow in the digital age.",
      },
      {
        id: "values",
        type: "features",
        title: "Our Values",
        items: [
          {
            id: "innovation",
            title: "Innovation",
            description:
              "We constantly push boundaries to deliver cutting-edge solutions.",
            icon: "Lightbulb",
          },
          {
            id: "excellence",
            title: "Excellence",
            description: "Quality and precision in everything we do.",
            icon: "Award",
          },
          {
            id: "collaboration",
            title: "Collaboration",
            description:
              "Building strong partnerships with our clients and team.",
            icon: "Users",
          },
        ],
      },
    ],
  },
  products: {
    title: "Our Products & Solutions",
    description:
      "Discover our comprehensive suite of software solutions designed to transform your business.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Products & Solutions",
        subtitle: "Digital Soft Solutions",
        content:
          "Comprehensive software solutions that drive innovation and growth for businesses worldwide.",
        cta: { text: "Explore Solutions", href: "#products" },
      },
      {
        id: "products",
        type: "cards",
        title: "Our Solutions",
        items: [
          {
            id: "digital-soft",
            title: "Digital Soft Solutions",
            description:
              "Complete software development and digital transformation services.",
            link: "/products/digital-soft-solutions",
          },
          {
            id: "ai-analytics",
            title: "AI-Powered Analytics",
            description:
              "Transform your data into actionable insights with advanced AI.",
            link: "/products/ai-analytics",
          },
          {
            id: "cloud-infra",
            title: "Cloud Infrastructure",
            description:
              "Scalable and secure cloud solutions for modern businesses.",
            link: "/products/cloud-infrastructure",
          },
        ],
      },
    ],
  },
  services: {
    title: "Our Services",
    description:
      "Professional consulting, development, and design services to accelerate your digital transformation.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Professional Services",
        subtitle: "Expert Solutions for Every Need",
        content:
          "From consulting to custom development, we provide comprehensive services to help your business thrive.",
      },
      {
        id: "services",
        type: "features",
        title: "What We Offer",
        items: [
          {
            id: "consulting",
            title: "Technology Consulting",
            description:
              "Strategic guidance to align technology with your business goals.",
            icon: "Target",
          },
          {
            id: "development",
            title: "Custom Development",
            description:
              "Tailored software solutions built to your specifications.",
            icon: "Code",
          },
          {
            id: "ui-ux",
            title: "UI/UX Design",
            description: "Beautiful, intuitive interfaces that delight users.",
            icon: "Palette",
          },
          {
            id: "staff-aug",
            title: "Staff Augmentation",
            description:
              "Extend your team with our skilled developers and experts.",
            icon: "UserPlus",
          },
        ],
      },
    ],
  },
  careers: {
    title: "Careers at Next Evolvion",
    description:
      "Join our team of innovators and help shape the future of software development.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Join Our Team",
        subtitle: "Shape the Future of Technology",
        content:
          "Be part of a dynamic team that's revolutionizing how businesses use technology.",
        cta: { text: "View Open Positions", href: "#jobs" },
      },
      {
        id: "jobs",
        type: "cards",
        title: "Open Positions",
        items: [
          {
            id: "frontend-dev",
            title: "Senior Frontend Developer",
            description:
              "Build amazing user experiences with modern web technologies.",
            link: "/careers/frontend-developer",
          },
          {
            id: "backend-dev",
            title: "Backend Engineer",
            description: "Design and implement robust server-side solutions.",
            link: "/careers/backend-engineer",
          },
          {
            id: "ui-ux-designer",
            title: "UI/UX Designer",
            description: "Create beautiful and intuitive user interfaces.",
            link: "/careers/ui-ux-designer",
          },
        ],
      },
    ],
  },
  "case-studies": {
    title: "Case Studies & Portfolio",
    description:
      "See how we've helped businesses transform and succeed with our solutions.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Success Stories",
        subtitle: "Real Results, Real Impact",
        content:
          "Discover how our solutions have transformed businesses across industries.",
      },
      {
        id: "cases",
        type: "cards",
        title: "Featured Case Studies",
        items: [
          {
            id: "ecommerce-platform",
            title: "E-commerce Platform Transformation",
            description:
              "Increased sales by 300% with a modern, scalable platform.",
            link: "/case-studies/ecommerce-platform",
          },
          {
            id: "fintech-app",
            title: "FinTech Mobile App",
            description:
              "Secure, user-friendly banking app serving 100K+ users.",
            link: "/case-studies/fintech-app",
          },
        ],
      },
    ],
  },
  blog: {
    title: "Blog & Insights",
    description:
      "Stay updated with the latest trends, insights, and news from the world of technology.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Insights & Updates",
        subtitle: "Stay Ahead of Technology Trends",
        content:
          "Get the latest insights on software development, AI, and digital transformation.",
      },
      {
        id: "featured",
        type: "cards",
        title: "Featured Articles",
        items: [
          {
            id: "ai-future",
            title: "The Future of AI in Software Development",
            description:
              "How artificial intelligence is reshaping the development landscape.",
            link: "/blog/ai-future",
          },
          {
            id: "web3-trends",
            title: "Web3 Development Trends 2025",
            description:
              "What's next for decentralized applications and blockchain.",
            link: "/blog/web3-trends",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contact Us",
    description:
      "Get in touch with our team to discuss your project or learn more about our services.",
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Let's Work Together",
        subtitle: "Ready to Start Your Project?",
        content:
          "Contact our team to discuss how we can help transform your business with innovative software solutions.",
        cta: { text: "Schedule a Call", href: "#contact" },
      },
      {
        id: "contact",
        type: "contact",
        title: "Get In Touch",
        content:
          "We'd love to hear from you. Send us a message and we'll respond within 24 hours.",
      },
      {
        id: "offices",
        type: "features",
        title: "Our Offices",
        items: [
          {
            id: "us-office",
            title: "San Francisco, USA",
            description:
              "Our headquarters in the heart of Silicon Valley. Visit us for in-person meetings and collaboration.",
            icon: "MapPin",
          },
          {
            id: "nepal-office",
            title: "Kathmandu, Nepal",
            description:
              "Our development center in Nepal, home to our talented engineering team.",
            icon: "MapPin",
          },
        ],
      },
      {
        id: "quick-contact",
        type: "cards",
        title: "Quick Contact Options",
        items: [
          {
            id: "sales",
            title: "Sales Inquiries",
            description:
              "Ready to start a project? Our sales team will help you find the perfect solution.",
            link: "mailto:sales@nextevolvion.com",
          },
          {
            id: "support",
            title: "Technical Support",
            description:
              "Need help with an existing project? Our support team is here to assist.",
            link: "mailto:support@nextevolvion.com",
          },
          {
            id: "careers",
            title: "Join Our Team",
            description:
              "Interested in working with us? Check out our open positions.",
            link: "/careers",
          },
          {
            id: "partnerships",
            title: "Partnerships",
            description:
              "Explore partnership opportunities and collaboration possibilities.",
            link: "mailto:partnerships@nextevolvion.com",
          },
        ],
      },
    ],
  },
};
