import { CaseStudy } from "../types";

const grow: CaseStudy = {
  title: "Grow Therapy",
  slug: "grow",
  year: "2024",
  eyebrow: "Scaling care through better design",
  role: "Senior Brand Designer",
  client: "Grow Therapy",
  duration: "12 weeks",
  tools: ["Figma", "React", "TypeScript", "Framer Motion"],
  meta: [
    { label: "Industry", value: "HealthTech" },
    { label: "Role", value: "Staff Visual Designer" },
    { label: "Services", value: "Art Direction, UI/UX Design, Design Systems, Web Design" },
  ],
  summary:
    "A digital-first brand and product design for a venture studio scaling climate-focused startups.",
  coverImage: "/images/grow/image-cover-grow-therapy.jpg",
  heroImage: "/images/grow/image-hero-grow-therapy-b.jpg",
  order: 2,
  featured: true,
  draft: false,
  seoTitle: "Grow Therapy — Studio Schultz",
  seoDescription:
    "Brand strategy and digital product design for Grow Therapy, a climate-tech venture studio.",
  modules: [ 
    {
      type: "intro",
      heading: "Scaling with intention",
      body: "With a larger rebrand on the horizon, Grow Therapy needed a visual identity that could evolve without starting over. I developed a new logomark to complement the existing wordmark, expanded the visual language, and built a modular system spanning brand, website, and marketplace experiences. \n\n The result was a more cohesive, expressive identity designed to meet the needs of the business today while leaving room for what came next.",
    },
      {
      type: "media-full",
      image: "/images/grow/image-logo-overview.jpg",
      alt: "Grow Therapy brand system overview",
    },
     {
      type: "media-2up",
      ratio: "3:4",
      images: [
        { src: "/images/grow/image-brand-system-quincy.jpg", alt: "Grow detail" },
        { src: "/images/grow/image-brand-system-aktiv-grotesk.jpg", alt: "Grow detail" },
      ],
    },
        {
      type: "media-full",
      image: "/images/grow/image-grow-therapy-palette.jpg",
      alt: "Grow Therapy brand system overview",
    },
      {
      type: "media-full",
      image: "/images/grow/image-grow-therapy-business-cards-b.jpg",
      alt: "Grow Therapy brand system overview",
    },
    {
      type: "section-heading",
      label: "Approach",
      heading: "Project highlights",
    },
    {
      type: "metrics",
      items: [
        {
          label: "+9.17%",
          value: "Increased Bookings",
          description:
            "Increase in confirmed bookings following a redesigned landing page experience",
        },
        {
          label: "+6.9%",
          value: "Concersion Lift",
          description:
            "Lift in booking conversion from a redesigned hero and search experience",
        },
        {
          label: "+12%",
          value: "Filters Experience",
          description:
            "Increase in booking conversion by simplifying care selection within the search experience",
        },
      ],
    },
    
    {
      type: "media-2up",
      images: [
        { src: "/images/grow/cover.jpg", alt: "Grow brand elements" },
        { src: "/images/grow/cover.jpg", alt: "Grow interface design" },
      ],
    },
    {
      type: "media-full",
      image: "/images/grow/image-grow-ui-a.jpg",
      alt: "Grow Therapy website on multiple devices",
    },
    // TODO: sample portrait layout — swap cover.jpg for real 3:4 images
    {
      type: "media-2up",
      ratio: "3:4",
      images: [
        { src: "/images/grow/image-brand-system-quincy.jpg", alt: "Grow detail" },
        { src: "/images/grow/image-brand-system-aktiv-grotesk.jpg", alt: "Grow detail" },
      ],
    },
    {
      type: "media-full",
      image: "/images/grow/cover.jpg",
      alt: "Grow detail",
    },
    {
      type: "media-split",
      portrait: { src: "/images/grow/cover.jpg", alt: "Grow detail" },
      stack: [
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
      ],
    },
    {
      type: "media-2up",
      ratio: "3:4",
      images: [
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
      ],
    },
    // TODO: sample 4:5 pair + 16:9 full — swap cover.jpg for real images
    {
      type: "media-2up",
      ratio: "4:5",
      images: [
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
      ],
    },
    {
      type: "media-full",
      ratio: "16:9",
      image: "/images/grow/cover.jpg",
      alt: "Grow detail",
    },
    {
      type: "media-2up",
      images: [
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
        { src: "/images/grow/cover.jpg", alt: "Grow detail" },
      ],
    },
    {
      type: "media-full",
      image: "/images/grow/image-grow-therapy-home-page.jpg",
      alt: "Grow brand system final overview",
    },
    {
      type: "media-2up",
      images: [
        { src: "/images/grow/image-business-cards-test.jpg", alt: "Grow detail" },
        { src: "/images/grow/image-couch-test.jpg", alt: "Grow detail" },
      ],
    },
    {
      type: "media-full",
      image: "/images/grow/image-grow-therapy-brand-overview.jpg",
      alt: "Grow brand system final overview",
    },
    {
      type: "text-block",
      body: "The system uses a deliberately constrained color palette — mostly monochrome with a single accent per sub-brand. This forces clarity and ensures that when color does appear, it carries weight.\n\nTypography follows the same logic: one family, strict hierarchy, no exceptions. The result is a brand that feels both unified and adaptable — each sub-brand distinct but unmistakably part of the same family.\n\nThe design emphasized reliability and efficiency, key attributes valued by their clients. Objectives included increasing brand recognition, improving client retention, and supporting expansion efforts.",
    },
  ],
};

export default grow;
