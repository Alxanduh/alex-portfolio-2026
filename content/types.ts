/* ============================================================
   CASE STUDY TYPES
   
   Every project file must satisfy the CaseStudy interface.
   Content is composed from a typed union of modules —
   this means you can mix and match content blocks without
   ever duplicating page layouts.
   ============================================================ */

/**
 * Module types — each represents a distinct content block.
 * The [slug] page renders these conditionally via a switch.
 * To add a new block type, add it here and handle it in
 * CaseStudyRenderer.tsx.
 */
export type CaseStudyModule =
  | { type: "intro"; heading: string; body: string }
  | { type: "text-block"; heading?: string; body: string }
  | { type: "metrics"; items: { label: string; value: string; description?: string }[] }
  | {
      type: "media-full";
      /* omit for 4:3; "16:9" for a shorter wide image (4:3 on mobile) */
      ratio?: "16:9";
      image: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "media-2up";
      /* omit for 1:1 squares; "3:4" tall portrait, "4:5" shorter portrait */
      ratio?: "3:4" | "4:5";
      images: { src: string; alt: string }[];
    }
  | { type: "media-3up"; images: { src: string; alt: string }[] }
  | {
      type: "media-split";
      /* 3:4 portrait on the left, two 4:3 images stacked on the right */
      portrait: { src: string; alt: string };
      stack: [{ src: string; alt: string }, { src: string; alt: string }];
    }
  | {
      type: "logo-grid";
      /* Caption (lower-left of each box): `name` on top, `detail` below,
         e.g. detail: "Craft brewery, 2021, CO" */
      logos: { src: string; name: string; detail?: string }[];
    }
  | { type: "quote"; text: string; author?: string; role?: string }
  | { type: "section-heading"; label?: string; heading: string };

/**
 * The main CaseStudy interface.
 * `order` controls sort position across the site.
 * `featured` controls homepage visibility.
 * `draft` prevents the page from being generated at build time.
 */
export interface CaseStudy {
  title: string;
  slug: string;
  year: string;
  eyebrow: string;          /* e.g. "Designing care that actually shows up" */
  role: string;
  client: string;
  duration: string;
  tools: string[];
  meta: { label: string; value: string }[];  /* Displayed as label-over-value pairs in hero */
  summary: string;
  coverImage: string;
  heroImage?: string;       /* Omit for a text-only hero (e.g. Logofolio) */
  order: number;
  featured: boolean;
  draft: boolean;
  seoTitle: string;
  seoDescription: string;
  modules: CaseStudyModule[];
}
