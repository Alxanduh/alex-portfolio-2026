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
  order: 4,
  featured: true,
  draft: false,
  seoTitle: "Logofolio — Studio Schultz",
  seoDescription:
    "Brand identity and packaging design for Logofolio, an industrial manufacturer.",
  modules: [
    {
      type: "logo-grid",
      // TODO: placeholder details — replace with real "Descriptor, Year, State"
      logos: [
        { src: "/images/logofolio/logos/logo-nsb.svg", name: "Northside Bottling Works Wapitipee", detail: "Bottling works, 2026, CO" },
        { src: "/images/logofolio/logos/logo-grow-therapy.svg", name: "Grow Therapy", detail: "Mental health platform, 2026, CO" },
        { src: "/images/logofolio/logos/logo-elsewhere.svg", name: "Elsewhere", detail: "Descriptor, 2026, CO" },
        { src: "/images/logofolio/logos/logo-focused-records.svg", name: "Focused Records", detail: "Record label, 2026, CO" },
        { src: "/images/logofolio/logos/logo-keen.svg", name: "Keen", detail: "Descriptor, 2026, CO" },
        { src: "/images/logofolio/logos/logo-black-river-barbershop.svg", name: "Black River Barbershop", detail: "Barbershop, 2026, CO" },
        { src: "/images/logofolio/logos/logo-modern-pro-roofing.svg", name: "Modern Pro Roofing", detail: "Roofing contractor, 2026, CO" },
        { src: "/images/logofolio/logos/logo-cocoa-and-rose-bakery.svg", name: "Cocoa and Rose Bakery", detail: "Bakery, 2026, CO" },
        { src: "/images/logofolio/logos/logo-omen.svg", name: "Omen", detail: "Descriptor, 2026, CO" },
        { src: "/images/logofolio/logos/logo-lana-albright.svg", name: "Lana Albright", detail: "Descriptor, 2026, CO" },
        { src: "/images/logofolio/logos/logo-stray.svg", name: "Stray", detail: "Descriptor, 2026, CO" },
        { src: "/images/logofolio/logos/logo-mj-yoga-studio.svg", name: "Michelle Johnson Yoga Instructor", detail: "Yoga instructor, 2026, CO" },
      ],
    },
  ],
};

export default logofolio;
