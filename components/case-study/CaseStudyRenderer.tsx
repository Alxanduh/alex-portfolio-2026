import { readFileSync } from "fs";
import path from "path";
import type { CSSProperties } from "react";
import Image from "next/image";
import FadeIn from "@/components/motion/FadeIn";
import type { CaseStudyModule } from "@/content";
import styles from "./CaseStudyRenderer.module.css";

/** Width ÷ height of an SVG in /public, read from its viewBox at build time (1 if unreadable) */
function getSvgRatio(src: string): number {
  try {
    const svg = readFileSync(path.join(process.cwd(), "public", src), "utf8");
    const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1];
    const [, , w, h] = (viewBox ?? "").trim().split(/[\s,]+/).map(Number);
    return w > 0 && h > 0 ? w / h : 1;
  } catch {
    return 1;
  }
}

/** Taller-than-wide marks get the same visual area as a square mark */
function getLogoMarkStyle(src: string): CSSProperties | undefined {
  const ratio = getSvgRatio(src);
  if (ratio >= 1) return undefined;
  return {
    "--logo-w": Math.sqrt(ratio),
    "--logo-h": 1 / Math.sqrt(ratio),
  } as CSSProperties;
}

interface CaseStudyRendererProps {
  modules: CaseStudyModule[];
}

/** Media module types that always use tight spacing between each other */
const MEDIA_TYPES = new Set(["media-full", "media-2up", "media-3up", "media-split"]);

/** media-2up ratio → box class (no ratio = 1:1) */
const PORTRAIT_CLASS = {
  "3:4": styles.mediaItemPortrait,
  "4:5": styles.mediaItemPortraitShort,
};

/**
 * Renders typed content modules into visual blocks.
 *
 * Spacing logic:
 * - Media modules use tight spacing (16px each side = 32px gap)
 * - Text, metrics, headings etc. use section-s (96px) or section-m (120px)
 */
export default function CaseStudyRenderer({ modules }: CaseStudyRendererProps) {
  return (
    <div>
      {modules.map((mod, index) => {
        const key = `${mod.type}-${index}`;
        const isMedia = MEDIA_TYPES.has(mod.type);

        // Media always tight, text/headings get full spacing
        const mediaSectionClass = isMedia ? styles.sectionTight : "section--s";

        switch (mod.type) {
          case "intro":
            return (
              <FadeIn key={key}>
                <section className="section--s">
                  <div className="container">
                    <div className={styles.introWrap}>
                      <div className={styles.intro}>
                        <span className="label-l text-secondary">
                          {mod.heading}
                        </span>
                        <div className={styles.bodyStack}>
                          {mod.body.split("\n\n").map((p, i) => (
                            <p key={i} className="body-l">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          case "text-block":
            return (
              <FadeIn key={key}>
                <section className="section--s">
                  <div className="container">
                    {mod.heading ? (
                      <div className={styles.textBlock}>
                        <span className="label-l text-secondary">
                          {mod.heading}
                        </span>
                        <div className={styles.bodyStack}>
                          {mod.body.split("\n\n").map((p, i) => (
                            <p key={i} className="body-l">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className={styles.textBlockCentered}>
                        <div className={styles.bodyStack}>
                          {mod.body.split("\n\n").map((p, i) => (
                            <p key={i} className="body-l">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </FadeIn>
            );

          case "metrics":
            return (
              <FadeIn key={key}>
                <section className={styles.sectionMetricsWrap}>
                  <div className="container">
                    <div className={styles.metrics}>
                      {mod.items.map((item) => (
                        <div key={item.label} className={styles.metricItem}>
                          <div className={styles.metricDivider} />
                          <div className={styles.metricContent}>
                            <span className="title-l">{item.label}</span>
                            {item.description && (
                              <p className="body-s text-secondary">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          case "media-full":
            return (
              <FadeIn key={key}>
                <section className={mediaSectionClass}>
                  <div className="container">
                    <div className={`${styles.mediaFull} ${mod.ratio === "16:9" ? styles.mediaFullWide : ""}`}>
                      <Image
                        src={mod.image}
                        alt={mod.alt}
                        fill
                        sizes="100vw"
                        className={styles.mediaFullImage}
                      />
                    </div>
                    {mod.caption && (
                      <p className={`label-m text-secondary ${styles.mediaCaption}`}>
                        {mod.caption}
                      </p>
                    )}
                  </div>
                </section>
              </FadeIn>
            );

          case "media-2up":
            return (
              <FadeIn key={key}>
                <section className={mediaSectionClass}>
                  <div className="container">
                    <div className={styles.media2up}>
                      {mod.images.map((img, idx) => (
                        <div
                          key={idx}
                          className={`${styles.mediaItem} ${mod.ratio ? PORTRAIT_CLASS[mod.ratio] : ""}`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="50vw"
                            className={styles.mediaItemImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          case "media-3up":
            return (
              <FadeIn key={key}>
                <section className={mediaSectionClass}>
                  <div className="container">
                    <div className={styles.media3up}>
                      {mod.images.map((img, idx) => (
                        <div key={idx} className={styles.mediaItem}>
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="33vw"
                            className={styles.mediaItemImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          case "media-split":
            return (
              <FadeIn key={key}>
                <section className={mediaSectionClass}>
                  <div className="container">
                    <div className={styles.mediaSplit}>
                      <div className={`${styles.mediaItem} ${styles.mediaItemPortrait}`}>
                        <Image
                          src={mod.portrait.src}
                          alt={mod.portrait.alt}
                          fill
                          sizes="(max-width: 767px) 100vw, 50vw"
                          className={styles.mediaItemImage}
                        />
                      </div>
                      <div className={styles.mediaSplitStack}>
                        {mod.stack.map((img, idx) => (
                          <div key={idx} className={styles.mediaFull}>
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes="(max-width: 767px) 100vw, 50vw"
                              className={styles.mediaFullImage}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          case "logo-grid":
            return (
              <FadeIn key={key}>
                <section className="section--s">
                  <div className="container">
                    <div className={styles.logoGrid}>
                      {mod.logos.map((logo, idx) => (
                        <figure key={idx} className={`${styles.mediaItem} ${styles.logoItem}`}>
                          <div
                            className={styles.logoMark}
                            style={getLogoMarkStyle(logo.src)}
                          >
                            <Image
                              src={logo.src}
                              alt={`${logo.name} logo`}
                              fill
                              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                              className={styles.logoMarkImage}
                            />
                          </div>
                          <figcaption className={styles.logoCaption}>
                            <span className="label-xs">{logo.name}</span>
                            {logo.detail && (
                              <span className="body-xs">{logo.detail}</span>
                            )}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          case "quote":
            return (
              <FadeIn key={key}>
                <section className="section--s">
                  <div className="container">
                    <blockquote className={styles.quote}>
                      <p className="title-l">
                        &ldquo;{mod.text}&rdquo;
                      </p>
                      {mod.author && (
                        <footer className={styles.quoteAttribution}>
                          <span className="label-m">{mod.author}</span>
                          {mod.role && (
                            <span className="label-m text-secondary">
                              {" — "}{mod.role}
                            </span>
                          )}
                        </footer>
                      )}
                    </blockquote>
                  </div>
                </section>
              </FadeIn>
            );

          case "section-heading":
            return (
              <FadeIn key={key}>
                <section className={styles.sectionHeadingWrap}>
                  <div className="container">
                    <div className={styles.sectionHeading}>
                      <h2 className="headline-s">{mod.heading}</h2>
                    </div>
                  </div>
                </section>
              </FadeIn>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
