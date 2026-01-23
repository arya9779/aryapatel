import { Layout, Pointer, Zap } from "lucide-react";
import { Feature108 } from "@/components/ui/feature108";

const demoData = {
  badge: "Portfolio Features",
  heading: "Showcase Your Work With Modern Components",
  description: "Build stunning portfolio sections with ease.",
  tabs: [
    {
      value: "tab-1",
      icon: <Zap className="h-auto w-4 shrink-0" />,
      label: "Fast Performance",
      content: {
        badge: "Optimized",
        title: "Lightning-fast load times.",
        description:
          "Built with Next.js and optimized for performance. Your portfolio loads instantly, keeping visitors engaged and impressed.",
        buttonText: "Learn More",
        imageSrc:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
        imageAlt: "Performance dashboard",
      },
    },
    {
      value: "tab-2",
      icon: <Pointer className="h-auto w-4 shrink-0" />,
      label: "Interactive Design",
      content: {
        badge: "Engaging",
        title: "Captivate your audience.",
        description:
          "Interactive components and smooth animations create an engaging experience that showcases your work in the best light.",
        buttonText: "View Examples",
        imageSrc:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        imageAlt: "Interactive design",
      },
    },
    {
      value: "tab-3",
      icon: <Layout className="h-auto w-4 shrink-0" />,
      label: "Responsive Layout",
      content: {
        badge: "Mobile-First",
        title: "Perfect on every device.",
        description:
          "Fully responsive design ensures your portfolio looks amazing on desktop, tablet, and mobile devices.",
        buttonText: "See Demo",
        imageSrc:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
        imageAlt: "Responsive layout",
      },
    },
  ],
};

function Feature108Demo() {
  return <Feature108 {...demoData} />;
}

export default Feature108Demo;
