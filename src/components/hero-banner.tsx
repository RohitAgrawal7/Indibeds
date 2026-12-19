"use client";

/**
 * HeroBanner
 * -----------------------------------------------------------------------------
 * Tall full-bleed carousel: photo first, readable copy panel, staged text motion.
 */

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";

export type BannerSlide = {
  id: string;
  eyebrow?: string;
  title: string;
  line: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
};

const DEFAULT_SLIDES: BannerSlide[] = [
  {
    id: "wedding",
    title: "Wedding Special",
    line: "Royal ceremony rooms — every piece listed for the bridal bed.",
    ctaLabel: "Shop wedding",
    ctaHref: "/wedding-specials",
    image: "/banners/hero-wedding-royal.jpg",
    imageAlt: "Royal wedding bedroom with elegant ivory and gold bedding",
  },
  {
    id: "comfort",
    title: "Family Comfort",
    line: "Soft nights for the whole house — cloth chosen for real sleep.",
    ctaLabel: "Shop bedsheets",
    ctaHref: "/solid-bedsheets",
    image: "/banners/hero-family-emotion.jpg",
    imageAlt: "Happy family sharing an emotional moment on premium bedsheets",
  },
  {
    id: "festive",
    title: "The Festive Edit",
    line: "Season beds, clear sizes, cloth you can see.",
    ctaLabel: "Shop solids",
    ctaHref: "/solid-bedsheets",
    image: "/banners/hero-festive-pattern.jpg",
    imageAlt: "Woman seated on a premium festive bed with geometric block-print bedsheets",
  },
];

const AUTO_MS = 6500;

const copyParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
  exit: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
};

const copyItem = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HeroBanner({
  slides = DEFAULT_SLIDES,
  className = "",
}: {
  slides?: BannerSlide[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const reduce = useReducedMotion();
  const count = slides.length;
  const slide = slides[index] ?? slides[0];

  const go = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
      setProgressKey((key) => key + 1);
    },
    [count],
  );

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const timer = window.setInterval(() => go(index + 1), AUTO_MS);
    return () => window.clearInterval(timer);
  }, [count, go, index, paused, reduce]);

  if (!slide) return null;

  return (
    <section
      className={cn("hero-banner", className)}
      aria-roledescription="carousel"
      aria-label="Promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="hero-banner__frame">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={slide.id}
            className="hero-banner__slide"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1, transition: easeOut }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.3 } }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}: ${slide.title}`}
          >
            <motion.div
              className="hero-banner__media"
              initial={reduce ? false : { scale: 1.04 }}
              animate={{
                scale: 1,
                transition: { duration: reduce ? 0 : 7.2, ease: "linear" },
              }}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                quality={92}
                sizes="100vw"
                className="hero-banner__image"
              />
            </motion.div>

            <motion.div
              className="hero-banner__content"
              variants={reduce ? undefined : copyParent}
              initial={reduce ? false : "hidden"}
              animate="show"
              exit={reduce ? undefined : "exit"}
            >
              <motion.p className="hero-banner__eyebrow" variants={reduce ? undefined : copyItem}>
                {slide.eyebrow || "Indibeds"}
              </motion.p>
              <motion.h1 className="hero-banner__title" variants={reduce ? undefined : copyItem}>
                {slide.title}
              </motion.h1>
              <motion.p className="hero-banner__line" variants={reduce ? undefined : copyItem}>
                {slide.line}
              </motion.p>
              <motion.div variants={reduce ? undefined : copyItem}>
                <Link href={slide.ctaHref} className="hero-banner__cta">
                  {slide.ctaLabel}
                </Link>
              </motion.div>
            </motion.div>
          </motion.article>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              className="hero-banner__arrow hero-banner__arrow--prev"
              aria-label="Previous slide"
              onClick={() => go(index - 1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-banner__arrow hero-banner__arrow--next"
              aria-label="Next slide"
              onClick={() => go(index + 1)}
            >
              ›
            </button>

            <div className="hero-banner__dots" role="tablist" aria-label="Slides">
              {slides.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}: ${item.title}`}
                  className={cn("hero-banner__dot", i === index && "is-active")}
                  onClick={() => go(i)}
                />
              ))}
            </div>

            {!reduce && (
              <div className="hero-banner__progress" aria-hidden>
                <span
                  key={progressKey}
                  className={cn("hero-banner__progress-bar", paused && "is-paused")}
                  style={{ animationDuration: `${AUTO_MS}ms` }}
                />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
