import { CaseStudy } from "../types";

const logofolio: CaseStudy = {
  title: "Logofolio",
  slug: "logofolio",
  year: "2024",
  eyebrow: "Crafting an industrial identity",
  role: "Brand Identity, Packaging, Art Direction",
  client: "Logofolio",
  duration: "6 weeks",
  tools: ["Figma", "Illustrator", "After Effects"],
  meta: [
    { label: "Industry", value: "Manufacturing" },
    { label: "Role", value: "Brand Identity, Packaging, Art Direction" },
    { label: "Services", value: "Brand, Packaging" },
  ],
  summary:
    "A comprehensive brand identity and packaging system for an industrial manufacturer embracing modern design.",
  coverImage: "/images/logofolio/cover.jpg",
  heroImage: "/images/logofolio/hero.jpg",
  order: 4,
  featured: true,
  draft: false,
  seoTitle: "Logofolio — Studio Schultz",
  seoDescription:
    "Brand identity and packaging design for Logofolio, an industrial manufacturer.",
  modules: [
    {
      type: "logo-grid",
      logos: [
        { src: "/images/logofolio/logos/logo-nsb.svg", alt: "Northside Bottling Works Wapitipee" },
        { src: "/images/logofolio/logos/logo-grow-therapy.svg", alt: "Grow Therapy" },
        { src: "/images/logofolio/logos/logo-elsewhere.svg", alt: "Elsewhere" },
        { src: "/images/logofolio/logos/logo-focused-records.svg", alt: "Focused Records" },
        { src: "/images/logofolio/logos/logo-keen.svg", alt: "Keen" },
        { src: "/images/logofolio/logos/logo-black-river-barbershop.svg", alt: "Black River Barbershop" },
        { src: "/images/logofolio/logos/logo-modern-pro-roofing.svg", alt: "Modern Pro Roofing" },
        { src: "/images/logofolio/logos/logo-cocoa-and-rose-bakery.svg", alt: "Cocoa and Rose Bakery" },
        { src: "/images/logofolio/logos/logo-omen.svg", alt: "Omen" },
        { src: "/images/logofolio/logos/logo-lana-albright.svg", alt: "Lana Albright" },
        { src: "/images/logofolio/logos/logo-stray.svg", alt: "Stray" },
        { src: "/images/logofolio/logos/logo-mj-yoga-studio.svg", alt: "Michelle Johnson Yoga Instructor" },
      ],
    },
  ],
};

export default logofolio;
