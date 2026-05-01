import { UploadIcon, VideoIcon, ZapIcon } from "lucide-react";

export const featuresData = [
  {
    icon: <UploadIcon className="w-6 h-6" />,
    title: "Smart Upload & Generation",
    desc: "Drag and drop your assets. We auto-optimize and generate content tailored to your brand and goals.",
  },
  {
    icon: <ZapIcon className="w-6 h-6" />,
    title: "Instant Generation",
    desc: "Optimize models deliver output in seconds with great fidelity. Generate multiple variations with one click.",
  },
  {
    icon: <VideoIcon className="w-6 h-6" />,
    title: "Video Synthesis & Editing",
    desc: "Bring product shots to life with dynamic video generation and easy editing tools. Perfect for social and web content.",
  },
];

export const plansData = [
  {
    id: "starter",
    name: "Starter",
    price: "$10",
    desc: "Best for early-stage startups.",
    credits: "28",

    features: [
      "25 credits per month",
      "Standard Quality",
      "No watermark",
      "Slower generation speed",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Growth",
    price: "$29",
    desc: "",
    credits: "Monthly",
    features: [
      "Everything in Starter",
      "Advanced UI/UX design",
      "Custom development",
      "Performance optimization",
      "Priority support",
    ],
    popular: true,
  },
  {
    id: "ultra",
    name: "Scale",
    price: "$3,999",
    desc: "For brands ready to scale fast.",
    credits: "Custom",
    features: [
      "Everything in Growth",
      "Dedicated project manager",
      "Ongoing optimization",
      "Marketing & growth support",
      "Chat + Email support",
    ],
  },
];

export const faqData = [
  {
    question: "how does the AI generation work?",
    answer:
      "We leverage state-of-the-art generative models trained on a vast dataset of images and videos. Our platform optimizes the generation process to deliver high-quality content in seconds, tailored to your brand and goals.",
  },
  {
    question: "Do I own the generated images?",
    answer:
      "Yes - you retain full commercial rights to all content generated through our platform. We believe in empowering creators and businesses to use their content freely without restrictions.",
  },
  {
    question: "can I cancel anytime?",
    answer:
      "Yes, you can cancel from your dashboard.You will retain access through the end of your billing periods.",
  },
  {
    question: "What input formats do you support?",
    answer:
      "We accept JPG, PNG, and WEBP. Outputs are high-resolution PNGs and MP4s optimized for web and social media.",
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { name: "Home", url: "#" },
      { name: "Features", url: "#" },
      { name: "pricing", url: "#" },
      { name: "FAQ", url: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", url: "#" },
      { name: "Terms of Service", url: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "Twitter", url: "#" },
      { name: "LinkedIn", url: "#" },
      { name: "GitHub", url: "#" },
    ],
  },
];
